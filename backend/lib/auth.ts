import { verifyJwt } from "./jwt";
import { prisma } from "@/lib/prisma";
import { unauthorized } from "@/lib/app-error";
import { isSessionCurrent } from "@/lib/auth-policy";

export async function getUserFromRequest(req: Request) {
  const authHeader = req.headers.get("authorization");

  const match = /^Bearer\s+(.+)$/i.exec(authHeader ?? "");
  if (!match) throw unauthorized();

  let claims;
  try {
    claims = verifyJwt(match[1]);
  } catch {
    throw unauthorized();
  }

  if (!Number.isInteger(claims.tokenVersion)) {
    throw unauthorized();
  }

  const account = await prisma.user.findUnique({
    where: { id: claims.userId },
    select: {
      id: true,
      role: true,
      isActive: true,
      deletedAt: true,
      auth: {
        select: { tokenVersion: true },
      },
    },
  });

  if (!isSessionCurrent(claims, account)) {
    throw unauthorized();
  }

  return {
    userId: claims.userId,
    role: claims.role,
    tokenVersion: claims.tokenVersion,
  };
}
