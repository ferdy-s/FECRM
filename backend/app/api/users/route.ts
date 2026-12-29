import { error, success } from "@/lib/response";
import { requireAuth } from "@/middlewares/auth.middleware";
import { withError } from "@/middlewares/error.middleware";
import { userService } from "@/services/user.service";
import { parsePagination } from "@/lib/pagination";

type AuthenticatedRequest = Request & {
  user: {
    userId: string;
    role: string;
  };
};

export const GET = withError(
  requireAuth(async (request: Request) => {
    const req = request as AuthenticatedRequest;
    const { searchParams } = new URL(req.url);
    const pagination = parsePagination(req);

    // Sales and Marketing only need a list of active sales owners for
    // lead assignment. Do not expose the full user directory to these roles.
    if (req.user.role === "SALES" || req.user.role === "MARKETING") {
      const result = await userService.listSalesOptions(
        searchParams.get("search") ?? undefined,
        pagination,
      );
      return success(result.items, 200, result.pagination);
    }

    if (!["ADMIN", "FINANCE", "MANAGER"].includes(req.user.role)) {
      return error("Forbidden", 403);
    }

    const result = await userService.list({
      role: searchParams.get("role"),
      isActive: searchParams.get("isActive"),
      search: searchParams.get("search"),
    }, pagination);

    return success(result.items, 200, result.pagination);
  }),
);
