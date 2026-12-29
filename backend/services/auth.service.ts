import { prisma } from "@/lib/prisma";
import { comparePassword } from "@/utils/hash";
import { signJwt } from "@/lib/jwt";
import { unauthorized } from "@/lib/app-error";

export const authService = {
  async login(
    email: string,
    password: string
  ) {

    const user =
      await prisma.user.findUnique({
        where: { email },
        include: { auth: true },
      });

    if (!user || !user.auth || !user.isActive || user.deletedAt) {
      throw unauthorized("Invalid credentials");
    }

    const isValid =
      await comparePassword(
        password,
        user.auth.passwordHash
      );

    if (!isValid) {
      throw unauthorized("Invalid credentials");
    }

    await prisma.auth.update({
      where: { userId: user.id },
      data: { lastLoginAt: new Date() },
    });

    const token = signJwt({
      userId: user.id,
      role: user.role,
      tokenVersion: user.auth.tokenVersion,
    });

    return {
      token,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },
};
