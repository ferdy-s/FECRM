import { paymentService } from "@/services/payment.service";

import { success } from "@/lib/response";

import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { parsePagination } from "@/lib/pagination";

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN", "SALES", "MARKETING"])(async (
      req: Request
    ) => {

      const body = await req.json();

      const user = (req as any).user;

      const payment =
        await paymentService.upload(
          body,
          user
        );

      return success(payment, 201);
    })
  )
);

export const GET = withError(
  requireAuth(async (req: Request) => {
    const result = await paymentService.list(parsePagination(req));
    return success(result.items, 200, result.pagination);
  })
);
