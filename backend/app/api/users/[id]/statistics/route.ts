import { error, success } from "@/lib/response";
import { requireAuth } from "@/middlewares/auth.middleware";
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

    return success(await userService.statistics(id));
  }),
);
