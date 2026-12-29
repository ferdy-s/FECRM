import { getUserFromRequest } from "@/lib/auth";
import { AppError } from "@/lib/app-error";

export function requireAuth(handler: Function) {
  return async (req: Request, ctx?: any) => {
    try {
      const user = await getUserFromRequest(req);

      // inject user ke request (custom)
      (req as any).user = user;

      return handler(req, ctx);
    } catch (err) {
      if (err instanceof AppError && err.status === 401) {
        return Response.json(
          { success: false, code: err.code, message: err.message },
          { status: err.status },
        );
      }

      throw err;
    }
  };
}
