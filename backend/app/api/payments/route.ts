import { paymentService } from "@/services/payment.service";

import { success } from "@/lib/response";

import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { parsePagination } from "@/lib/pagination";
import { paymentProofStorage } from "@/lib/payment-proof-storage";
import { badRequest } from "@/lib/app-error";

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN", "SALES"])(async (
      req: Request
    ) => {

      const user = (req as any).user;
      const contentLength = Number(req.headers.get("content-length") ?? 0);
      if (contentLength > 11 * 1024 * 1024) throw badRequest("Payment proof upload exceeds the 10 MB limit");
      const form = await req.formData();
      const invoiceId = String(form.get("invoiceId") ?? "");
      const amount = Number(form.get("amount"));
      const referenceNumber = String(form.get("referenceNumber") ?? "").trim() || undefined;
      const file = form.get("proofFile");
      if (!invoiceId || !(file instanceof File)) throw badRequest("Invoice and payment proof file are required");
      const proofUrl = await paymentProofStorage.save(file);
      let payment;
      try {
        payment = await paymentService.upload({ invoiceId, amount, referenceNumber, proofUrl }, user);
      } catch (error) {
        await paymentProofStorage.remove(proofUrl);
        throw error;
      }

      return success(payment, 201);
    })
  )
);

export const GET = withError(
  requireAuth(requireRole(["ADMIN", "FINANCE"])(async (req: Request) => {
    const result = await paymentService.list(parsePagination(req));
    return success(result.items, 200, result.pagination);
  }))
);
