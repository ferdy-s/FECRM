import { success, error } from "@/lib/response";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { withError } from "@/middlewares/error.middleware";
import { userService } from "@/services/user.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const POST = withError(
  requireAuth(
    requireRole(["ADMIN"])(async (request: Request, context: RouteContext) => {
      const { id } = await context.params;
      const body = await request.json();

      if (typeof body?.newPassword !== "string") {
        return error("newPassword is required", 400);
      }

      const result = await userService.resetPassword(id, body.newPassword);
      return success(result);
    }),
  ),
);
