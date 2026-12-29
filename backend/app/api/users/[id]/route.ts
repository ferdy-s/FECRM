import { error, success } from "@/lib/response";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";
import { withError } from "@/middlewares/error.middleware";
import { userService } from "@/services/user.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

type AuthenticatedRequest = Request & {
  user: {
    userId: string;
    role: string;
  };
};

export const GET = withError(
  requireAuth(async (request: Request, context: RouteContext) => {
    const req = request as AuthenticatedRequest;
    const { id } = await context.params;
    const canViewAnyUser = ["ADMIN", "FINANCE", "MANAGER"].includes(
      req.user.role,
    );

    if (!canViewAnyUser && req.user.userId !== id) {
      return error("Forbidden", 403);
    }

    return success(await userService.detail(id));
  }),
);

export const PUT = withError(
  requireAuth(
    requireRole(["ADMIN"])(async (request: Request, context: RouteContext) => {
      const { id } = await context.params;
      const body = await request.json();
      return success(await userService.update(id, body));
    }),
  ),
);

export const DELETE = withError(
  requireAuth(
    requireRole(["ADMIN"])(async (_request: Request, context: RouteContext) => {
      const { id } = await context.params;
      await userService.delete(id);
      return success({ message: "User disabled successfully" });
    }),
  ),
);
