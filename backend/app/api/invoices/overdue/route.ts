import { success } from "@/lib/response";

import { invoiceService }
from "@/services/invoice.service";

import { withError }
from "@/middlewares/error.middleware";

import { requireAuth }
from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const GET =
  withError(
    requireAuth(
      requireRole(["ADMIN", "FINANCE", "MANAGER"])(
      async () => {

        const result =
          await invoiceService
            .overdueInvoices();

        return success(result);
      }
      )
    )
  );
