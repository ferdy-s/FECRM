import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { badRequest, conflict, forbidden, notFound } from "@/lib/app-error";
import { calculateInvoiceProgress } from "@/lib/payment-math";
import {
  paginationMeta,
  type PaginationInput,
} from "@/lib/pagination";

export const paymentService = {
  async upload(data: any, user: any) {
    const invoice = await prisma.invoice.findUnique({
      where: {
        id: data.invoiceId,
      },

      include: {
        deal: {
          include: {
            assignee: true,
          },
        },
      },
    });

if (!invoice) {
  throw notFound("Invoice not found");
}

if (
  invoice.invoiceKind === "MASTER" &&
  invoice.paymentType === "TERMIN"
) {
  throw badRequest("Payment must be made to termin invoice");
}

if (
  invoice.status === "PAID"
) {
  throw conflict("Invoice already paid");
}

const remainingAmount =
  Number(
    invoice.remainingAmount
  );

if (
  Number(data.amount) >
  remainingAmount
) {
  throw badRequest("Payment exceeds remaining amount");
}

if (
  Number(data.amount) <= 0
) {
  throw badRequest("Payment amount must be greater than zero");
}

if (!data.proofUrl) {
  throw badRequest("Payment proof required");
}

    if (
      user.role === "SALES" &&
      invoice.deal.assignedTo !== user.userId
    ) {
      throw forbidden("You are not assigned to this deal");
    }

const pendingPayment =
await prisma.payment.findFirst({
  where: {
    invoiceId: invoice.id,
    status: "PENDING",
  },
});

if (pendingPayment) {
  throw conflict("Pending payment already exists");
}

const isOverdue =
  invoice.dueDate &&
  invoice.dueDate < new Date();

    const payment = await prisma.payment.create({
  data: {
    invoiceId: data.invoiceId,

    amount: data.amount,

    paymentMethod:
      invoice.paymentMethod,

    proofUrl: data.proofUrl,

    referenceNumber:
      data.referenceNumber,

    uploadedBy: user.userId,
  },
});

    await prisma.$transaction([
      prisma.activity.create({
        data: {
          leadId: invoice.deal.leadId,
          userId: user.userId,
          type: "FINANCE",
         description:
  isOverdue
    ? "Overdue payment uploaded"
    : "Payment proof uploaded",
        },
      }),

      prisma.auditLog.create({
        data: {
          entity: "Payment",
          entityId: payment.id,
          action:
  `UPLOAD_${invoice.invoiceNumber}`,
          userId: user.userId,
        },
      }),
    ]);

    return payment;
  },

async detail(paymentId: string) {
  const payment = await prisma.payment.findUnique({
    where: {
      id: paymentId,
    },

    include: {
      invoice: {
        include: {
          deal: {
            include: {
              lead: true,
              assignee: true,
              creator: true,
            },
          },
        },
      },

      uploader: true,

      verifier: true,
    },
  });

  if (!payment) {
    throw notFound("Payment not found");
  }

  return payment;
},



  async verify(
    paymentId: string,
    status: "VERIFIED" | "REJECTED",
    user: { userId: string } | null,
    isGateway = false,
  ) {
    if (status !== "VERIFIED" && status !== "REJECTED") {
      throw badRequest("Invalid payment status");
    }

    if (!isGateway && !user) {
      throw forbidden("Authenticated verifier is required");
    }

    const verifiedBy = isGateway ? null : user!.userId;

    // Serializable isolation plus a conditional status update ensures only one
    // verifier can apply this payment and that invoice totals are not lost when
    // two distinct payments for the same invoice are verified concurrently.
    for (let attempt = 0; ; attempt += 1) {
      try {
        return await prisma.$transaction(
          async (tx) => {
            const payment = await tx.payment.findUnique({
              where: { id: paymentId },
              include: {
                invoice: {
                  include: { deal: true },
                },
              },
            });

            if (!payment) {
              throw notFound("Payment not found");
            }

            if (payment.status !== "PENDING") {
              throw conflict("Only pending payment can be verified or rejected");
            }

            if (
              status === "VERIFIED" &&
              payment.invoice.remainingAmount.lt(payment.amount)
            ) {
              throw badRequest("Payment exceeds invoice remaining amount");
            }

            const paymentClaim = await tx.payment.updateMany({
              where: {
                id: paymentId,
                status: "PENDING",
              },
              data: {
                status,
                verifiedBy,
                verifiedAt: new Date(),
                ...(status === "VERIFIED" ? { paidAt: new Date() } : {}),
              },
            });

            if (paymentClaim.count !== 1) {
              throw conflict("Payment was already processed");
            }

            const updatedPayment = await tx.payment.findUniqueOrThrow({
              where: { id: paymentId },
            });

            if (status === "VERIFIED") {
              const progress = calculateInvoiceProgress(
                payment.invoice.amount,
                payment.invoice.paidAmount,
                payment.amount,
              );

              const updatedInvoice = await tx.invoice.update({
                where: { id: payment.invoiceId },
                data: {
                  paidAmount: progress.paidAmount,
                  remainingAmount: progress.remainingAmount,
                  status: progress.status,
                },
              });

              let masterInvoice = updatedInvoice;

              if (
                updatedInvoice.invoiceKind === "TERMIN" &&
                updatedInvoice.parentInvoiceId
              ) {
                const termInvoices = await tx.invoice.findMany({
                  where: { parentInvoiceId: updatedInvoice.parentInvoiceId },
                  select: { amount: true, paidAmount: true },
                });

                const totals = termInvoices.reduce(
                  (sum, invoice) => ({
                    amount: sum.amount.plus(invoice.amount),
                    paid: sum.paid.plus(invoice.paidAmount),
                  }),
                  {
                    amount: new Prisma.Decimal(0),
                    paid: new Prisma.Decimal(0),
                  },
                );
                const masterRemainingAmount = totals.amount.minus(totals.paid);
                const masterStatus = masterRemainingAmount.isZero()
                  ? "PAID"
                  : totals.paid.isZero()
                    ? "UNPAID"
                    : "PARTIAL";

                masterInvoice = await tx.invoice.update({
                  where: { id: updatedInvoice.parentInvoiceId },
                  data: {
                    amount: totals.amount,
                    paidAmount: totals.paid,
                    remainingAmount: masterRemainingAmount,
                    status: masterStatus,
                  },
                });
              }

              const outstandingAmount = payment.invoice.deal.grandTotal.minus(
                masterInvoice.paidAmount,
              );
              const safeOutstandingAmount = outstandingAmount.lt(0)
                ? new Prisma.Decimal(0)
                : outstandingAmount;

              await tx.deal.update({
                where: { id: payment.invoice.deal.id },
                data: {
                  collectedAmount: masterInvoice.paidAmount,
                  outstandingAmount: safeOutstandingAmount,
                  collectionStatus:
                    masterInvoice.status === "PAID"
                      ? "PAID"
                      : masterInvoice.paidAmount.isZero()
                        ? "UNPAID"
                        : "PARTIAL",
                },
              });
            }

            if (!isGateway) {
              await tx.activity.create({
                data: {
                  leadId: payment.invoice.deal.leadId,
                  userId: user!.userId,
                  type: "FINANCE",
                  description:
                    status === "VERIFIED"
                      ? "Payment verified"
                      : "Payment rejected",
                },
              });

              await tx.auditLog.create({
                data: {
                  entity: "Payment",
                  entityId: payment.id,
                  action: `${status}_${payment.invoice.invoiceNumber}`,
                  userId: user!.userId,
                },
              });
            }

            return updatedPayment;
          },
          {
            isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
          },
        );
      } catch (error) {
        const isSerializationConflict =
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2034";

        if (!isSerializationConflict || attempt >= 2) {
          throw error;
        }
      }
    }
  },

  async reject(
  paymentId: string,
  reason: string,
  user: any
) {

  const payment =
    await prisma.payment.findUnique({

      where: {
        id: paymentId,
      },

      include: {
        invoice: true,
      },

    });

  if (!payment) {
    throw notFound("Payment not found");
  }

  if (
    payment.status !== "PENDING"
  ) {
    throw conflict("Only pending payment can be rejected");
  }

  const updated =
    await prisma.payment.update({

      where: {
        id: paymentId,
      },

      data: {

        status: "REJECTED",

        verifiedBy:
          user.userId,

        verifiedAt:
          new Date(),

      },

    });

  return updated;
},

  async list(pagination: PaginationInput) {
    const [items, total] = await Promise.all([
      prisma.payment.findMany({
        include: {
          invoice: true,
          verifier: true,
          uploader: true,
        },
        orderBy: { createdAt: "desc" },
        skip: pagination.skip,
        take: pagination.take,
      }),
      prisma.payment.count(),
    ]);

    return {
      items,
      pagination: paginationMeta(pagination, total),
    };
  },
};
