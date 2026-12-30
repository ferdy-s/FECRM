import { prisma } from "@/lib/prisma";
import { paymentProofStorage } from "@/lib/payment-proof-storage";
import { forbidden, notFound } from "@/lib/app-error";
import { requireAuth } from "@/middlewares/auth.middleware";
import { withError } from "@/middlewares/error.middleware";

export const runtime = "nodejs";

export const GET = withError(requireAuth(async (req: Request, context: any) => {
  const user = (req as any).user;
  if (!["ADMIN", "FINANCE", "SALES"].includes(user.role)) throw forbidden("You cannot view payment evidence");
  const { key } = await context.params;
  const proofUrl = `/payments/proofs/${key}`;
  const payment = await prisma.payment.findFirst({
    // Accept the earlier stored form as well. It included /api even though
    // the frontend Axios base URL already includes that prefix.
    where: { proofUrl: { in: [proofUrl, `/api${proofUrl}`] } },
    include: { invoice: { include: { deal: { select: { assignedTo: true } } } } },
  });
  if (!payment) throw notFound("Payment proof not found");
  if (user.role === "SALES" && payment.uploadedBy !== user.userId && payment.invoice.deal.assignedTo !== user.userId) {
    throw forbidden("You are not assigned to this deal");
  }
  const file = await paymentProofStorage.read(proofUrl);
  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "Content-Type": file.contentType,
      "Content-Length": String(file.bytes.byteLength),
      "Content-Disposition": `inline; filename="payment-proof.${file.contentType === "application/pdf" ? "pdf" : "image"}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}));
