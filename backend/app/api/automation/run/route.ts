import { success } from "@/lib/response";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { withError } from "@/middlewares/error.middleware";
import { automationService } from "@/services/automation.service";

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN"])(async () => {
      const result = await automationService.runAll();
      return success(result);
    }),
  ),
);
