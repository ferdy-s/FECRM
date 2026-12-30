import { success } from "@/lib/response";
import { invoiceService } from "@/services/invoice.service";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const GET = withError(
  requireAuth(requireRole(["ADMIN", "FINANCE", "MANAGER", "SALES"])(async (req: Request) => {

    const pathname =
      new URL(req.url).pathname;

    const invoiceId =
      pathname.split("/")[3];

    const result =
      await invoiceService.getProgress(
        invoiceId
      );

    return success(result);
  }))
);
