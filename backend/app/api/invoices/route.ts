import { invoiceService } from "@/services/invoice.service";

import { success } from "@/lib/response";

import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { parsePagination } from "@/lib/pagination";

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN", "FINANCE"])(async (
      req: Request
    ) => {

      const body = await req.json();

      const user = (req as any).user;

      const invoice =
        await invoiceService.create(
          body,
          user
        );

      return success(invoice, 201);
    })
  )
);

export const GET = withError(
  requireAuth(requireRole(["ADMIN", "FINANCE", "MANAGER"])(async (req: Request) => {
    const result = await invoiceService.list(parsePagination(req));
    return success(result.items, 200, result.pagination);
  }))
);
