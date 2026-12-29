import { prisma } from "@/lib/prisma";
import { UserRole, type Prisma } from "@prisma/client";
import { hashPassword } from "@/utils/hash";
import { validateRequired } from "@/utils/validator";
import { generateTemporaryPassword } from "@/utils/password";
import { badRequest, conflict, notFound } from "@/lib/app-error";
import {
  paginationMeta,
  type PaginatedResult,
  type PaginationInput,
} from "@/lib/pagination";

type UserListFilters = {
  role?: string | null;
  isActive?: string | null;
  search?: string | null;
};

export const userService = {
  async invite(data: {
    name: string;
    email: string;
    role: string;
    createdBy: string;
  }) {
    validateRequired({
      name: data.name,
      email: data.email,
      role: data.role,
    });

    // cek email sudah ada
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw conflict("Email already exists");
    }

    const tempPassword = generateTemporaryPassword();
    const passwordHash = await hashPassword(tempPassword);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        role: data.role as any,
        auth: {
          create: {
            passwordHash,
          },
        },
      },
    });
    

    return {
      user,
      tempPassword,
    };
  },

  async detail(id: string) {

  const user =
    await prisma.user.findUnique({

      where: {
        id,
      },

      include: {
        auth: false,
      },

    });

  if (!user) {
    throw notFound("User not found");
  }

  return user;
},

async update(
  id: string,
  data: any
) {

  const existing =
    await prisma.user.findUnique({

      where: {
        id,
      },

    });

  if (!existing) {
    throw notFound("User not found");
  }

  const nextRole = data.role ?? existing.role;
  const nextIsActive = data.isActive ?? existing.isActive;
  const mustRevokeSessions =
    nextRole !== existing.role || nextIsActive !== existing.isActive;

  return prisma.$transaction(async (tx) => {
    const updated = await tx.user.update({
      where: { id },
      data: {
        name: data.name ?? existing.name,
        email: data.email ?? existing.email,
        role: nextRole,
        isActive: nextIsActive,
        deletedAt:
          data.isActive === true ? null : existing.deletedAt,
      },
    });

    if (mustRevokeSessions) {
      await tx.auth.updateMany({
        where: { userId: id },
        data: { tokenVersion: { increment: 1 } },
      });
    }

    return updated;
  });
},

async delete(id: string) {

  const existing =
    await prisma.user.findUnique({

      where: {
        id,
      },

    });

  if (!existing) {
    throw notFound("User not found");
  }

  return prisma.$transaction(async (tx) => {
    const updated = await tx.user.update({
      where: { id },
      data: {
        isActive: false,
        deletedAt: new Date(),
      },
    });

    await tx.auth.updateMany({
      where: { userId: id },
      data: { tokenVersion: { increment: 1 } },
    });

    return updated;
  });
},

async resetPassword(id: string, newPassword: string) {

  if (newPassword.length < 12) {
    throw badRequest("Password must be at least 12 characters");
  }

  const user =
    await prisma.user.findUnique({

      where: {
        id,
      },

      include: {
        auth: true,
      },

    });

  if (!user) {

    throw notFound("User not found");

  }

  if (!user.auth) {

    throw notFound("Authentication data not found");

  }

  const passwordHash =
    await hashPassword(
      newPassword
    );

  await prisma.auth.update({

    where: {
      userId: id,
    },

    data: {
      passwordHash,
      tokenVersion: {
        increment: 1,
      },
    },

  });

  return {

    user: {

      id: user.id,

      name: user.name,

      email: user.email,

      role: user.role,

    },

  };

},

async statistics(id: string) {

  const totalLead =
    await prisma.lead.count({

      where: {
        assignedTo: id,
      },

    });

  const totalDeal =
    await prisma.deal.count({

      where: {
        assignedTo: id,
      },

    });

  const wonDeal =
    await prisma.deal.count({

      where: {

        assignedTo: id,

        status: "WON",

      },

    });

  const conversionRate =
    totalDeal === 0
      ? 0
      : (
          wonDeal /
          totalDeal
        ) * 100;

  return {

    totalLead,

    totalDeal,

    wonDeal,

    conversionRate:
      Number(
        conversionRate.toFixed(2)
      ),

  };
},

async list(
  filters: UserListFilters,
  pagination: PaginationInput,
): Promise<PaginatedResult<{
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
  deletedAt: Date | null;
}>> {

  const where: Prisma.UserWhereInput = {};

  if (filters?.role) {
    if (!Object.values(UserRole).includes(filters.role as UserRole)) {
      throw badRequest("Invalid user role filter");
    }
    where.role = filters.role as UserRole;
  }

  if (filters?.isActive) {

  where.isActive =
    filters.isActive === "true";

}

  if (filters?.search) {

    where.OR = [

      {
        name: {
          contains: filters.search,
          mode: "insensitive",
        },
      },

      {
        email: {
          contains: filters.search,
          mode: "insensitive",
        },
      },

    ];
  }

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      include: { auth: false },
      orderBy: { createdAt: "desc" },
      skip: pagination.skip,
      take: pagination.take,
    }),
    prisma.user.count({ where }),
  ]);

  return {
    items,
    pagination: paginationMeta(pagination, total),
  };
},

async listSalesOptions(
  search: string | undefined,
  pagination: PaginationInput,
): Promise<PaginatedResult<{ id: string; name: string }>> {
  const where = {
      role: "SALES",
      isActive: true,
      deletedAt: null,
      ...(search
        ? {
            name: {
              contains: search,
              mode: "insensitive" as const,
            },
          }
        : {}),
  } as const;

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: { id: true, name: true },
      orderBy: { name: "asc" },
      skip: pagination.skip,
      take: pagination.take,
    }),
    prisma.user.count({ where }),
  ]);

  return {
    items,
    pagination: paginationMeta(pagination, total),
  };
},

};



