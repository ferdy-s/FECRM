import { success } from "@/lib/response";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { invoiceBreakdownService } from "@/services/invoice-breakdown.service";

export const GET = withError(
  requireAuth(requireRole(["ADMIN", "FINANCE", "MANAGER", "SALES"])(async (
    _req: Request,
    context: { params: Promise<{ id: string }> },
  ) => {
    const { id } = await context.params;
    const result = await invoiceBreakdownService.detail(id);
    return success(result);
  })),
);
