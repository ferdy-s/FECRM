export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

import { invoicePdfService } from "@/services/invoice-pdf.service";
import { withError } from "@/middlewares/error.middleware";
import { requireAuth } from "@/middlewares/auth.middleware";
import { requireRole } from "@/middlewares/role.middleware";

export const GET = withError(
  requireAuth(requireRole(["ADMIN", "FINANCE", "MANAGER", "SALES"])(async (_req: Request, context: { params: Promise<{ id: string }> }) => {
    const { id } = await context.params;
    const pdf = await invoicePdfService.generate(id);

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=invoice-${id}.pdf`,
        "Cache-Control": "private, no-store",
      },
    });
  })),
);
