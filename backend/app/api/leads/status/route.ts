import { leadService } from "@/services/lead.service";
import { success } from "@/lib/response";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const PATCH = withError(
  requireAuth(
    requireRole(["SALES", "MARKETING", "MANAGER"])(async (req: Request) => {
      const { leadId, status } = await req.json();
      const user = (req as any).user;

      if (!leadId || typeof status !== "string") {
        return Response.json(
          { success: false, code: "VALIDATION_ERROR", message: "Lead and status are required." },
          { status: 400 },
        );
      }

      const result = await leadService.updateStatus(leadId, status, user);
      return success(result);
    })
  )
);
