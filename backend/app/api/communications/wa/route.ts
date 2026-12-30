import { communicationService } from "@/services/communication.service";
import { success } from "@/lib/response";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const runtime = "nodejs";

export const POST = withError(
  requireAuth(requireRole(["SALES"])(async (req: Request) => {
    const body = await req.json();
    const user = (req as any).user;

    const result = await communicationService.sendWhatsApp(
      body,
      user
    );

    return success(result, 201);
  }))
);
