import { Prisma } from "@prisma/client";
import { badRequest } from "@/lib/app-error";

export function calculateInvoiceProgress(
  invoiceAmount: Prisma.Decimal,
  currentPaidAmount: Prisma.Decimal,
  paymentAmount: Prisma.Decimal,
) {
  const paidAmount = currentPaidAmount.plus(paymentAmount);
  const remainingAmount = invoiceAmount.minus(paidAmount);

  if (paymentAmount.lte(0) || remainingAmount.lt(0)) {
    throw badRequest("Payment exceeds invoice amount or is not positive");
  }

  return {
    paidAmount,
    remainingAmount,
    status: remainingAmount.isZero() ? ("PAID" as const) : ("PARTIAL" as const),
  };
}
