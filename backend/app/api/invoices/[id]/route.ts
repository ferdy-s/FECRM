import { invoiceService } from "@/services/invoice.service";

import { success } from "@/lib/response";

import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN", "FINANCE", "SALES"])(async (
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
  requireAuth(async (_req: Request, context: { params: Promise<{ id: string }> }) => {
    const { id } = await context.params;
    const invoice = await invoiceService.detail(id);
    return success(invoice);
  })
);
