import { dealService } from "@/services/deal.service";
import { success } from "@/lib/response";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { parsePagination } from "@/lib/pagination";

export const GET = withError(
  requireAuth(
    requireRole(["ADMIN", "FINANCE", "SALES"])(async (req: Request) => {
    const user = (req as any).user;
    const result = await dealService.listInvoiceable(parsePagination(req), user);

    return success(result.items, 200, result.pagination);
  })),
);
