import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { badRequest, notFound } from "@/lib/app-error";

const MAX_BYTES = 10 * 1024 * 1024;
const localDir = path.join(process.cwd(), "uploads", "payment-proofs");
const region = process.env.AWS_REGION;
const bucket = process.env.AWS_S3_BUCKET;
const s3 = region && bucket ? new S3Client({ region }) : null;

const allowed = new Map([
  ["image/jpeg", { ext: "jpg", signature: (b: Buffer) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff }],
  ["image/png", { ext: "png", signature: (b: Buffer) => b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) }],
  ["image/webp", { ext: "webp", signature: (b: Buffer) => b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP" }],
  ["application/pdf", { ext: "pdf", signature: (b: Buffer) => b.toString("ascii", 0, 5) === "%PDF-" }],
]);

function storageKey(proofUrl: string) {
  const key = proofUrl.replace(
    /^\/(?:api\/)?payments\/proofs\//,
    ""
  );
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp|pdf)$/i.test(key)) {
    throw notFound("Payment proof not found");
  }
  return key;
}

export const paymentProofStorage = {
  async save(file: File) {
    if (!file || file.size <= 0 || file.size > MAX_BYTES) throw badRequest("Payment proof must be between 1 byte and 10 MB");
    const spec = allowed.get(file.type);
    if (!spec) throw badRequest("Payment proof must be a JPG, PNG, WebP, or PDF file");
    const bytes = Buffer.from(await file.arrayBuffer());
    if (!spec.signature(bytes)) throw badRequest("The uploaded file does not match its declared type");
    const key = `${randomUUID()}.${spec.ext}`;
    if (s3 && bucket) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key: `payment-proofs/${key}`, Body: bytes, ContentType: file.type, ServerSideEncryption: "AES256" }));
    } else {
      if (process.env.NODE_ENV === "production") throw new Error("Payment proof object storage is not configured");
      await mkdir(localDir, { recursive: true });
      await writeFile(path.join(localDir, key), bytes, { flag: "wx", mode: 0o600 });
    }
    // The frontend Axios base URL already ends in /api.
    return `/payments/proofs/${key}`;
  },

  async remove(proofUrl: string) {
    const key = storageKey(proofUrl);
    if (s3 && bucket) await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: `payment-proofs/${key}` }));
    else await unlink(path.join(localDir, key)).catch(() => undefined);
  },

  async read(proofUrl: string) {
    const key = storageKey(proofUrl);
    if (s3 && bucket) {
      const result = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: `payment-proofs/${key}` }));
      if (!result.Body) throw notFound("Payment proof not found");
      return { bytes: Buffer.from(await result.Body.transformToByteArray()), contentType: result.ContentType ?? contentType(key) };
    }
    try { return { bytes: await readFile(path.join(localDir, key)), contentType: contentType(key) }; }
    catch { throw notFound("Payment proof not found"); }
  },
};

function contentType(key: string) {
  return key.endsWith(".pdf") ? "application/pdf" : key.endsWith(".png") ? "image/png" : key.endsWith(".webp") ? "image/webp" : "image/jpeg";
}
