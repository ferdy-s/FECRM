import { Prisma } from "@prisma/client";
import { AppError } from "@/lib/app-error";

function jsonError(message: string, code: string, status: number) {
  return Response.json(
    { success: false, code, message },
    { status },
  );
}

export function withError(handler: any) {
  return async (req: Request, context: any) => {
    try {
      return await handler(req, context);
    } catch (err) {
      if (err instanceof AppError) {
        return jsonError(err.message, err.code, err.status);
      }

      if (err instanceof SyntaxError) {
        return jsonError("Malformed JSON request body", "BAD_REQUEST", 400);
      }

      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
          return jsonError("A record with this value already exists", "CONFLICT", 409);
        }

        if (err.code === "P2025") {
          return jsonError("Record not found", "NOT_FOUND", 404);
        }

        if (err.code === "P2003") {
          return jsonError(
            "The operation conflicts with related records",
            "RELATION_CONFLICT",
            409,
          );
        }

        if (err.code === "P2034") {
          return jsonError(
            "The operation conflicted with another update; retry the request",
            "TRANSACTION_CONFLICT",
            409,
          );
        }
      }

      // Keep diagnostics server-side and never disclose database or provider
      // details through API responses.
      console.error("Unhandled API error:", err);
      return jsonError("Internal Server Error", "INTERNAL_ERROR", 500);
    }
  };
}
