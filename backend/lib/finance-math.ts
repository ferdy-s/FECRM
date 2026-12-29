import { Prisma } from "@prisma/client";

type MoneyValue = number | string | Prisma.Decimal;

export type FinancialInvoice = {
  id?: string;
  dealId?: string;
  invoiceKind: string;
  paymentType: string;
  status: string;
  amount: MoneyValue;
  paidAmount: MoneyValue;
  dueDate?: Date | null;
  deletedAt?: Date | null;
};

/** One billable record per amount: full master invoices and termin invoices.
 * Termin master invoices are summaries of their children and must not be added
 * to the children a second time.
 */
export const FINANCIAL_INVOICE_WHERE: Prisma.InvoiceWhereInput = {
  deletedAt: null,
  status: { notIn: ["DRAFT", "CANCELLED"] },
  OR: [
    { invoiceKind: "MASTER", paymentType: "FULL" },
    { invoiceKind: "TERMIN" },
  ],
};

export function isFinancialInvoice(
  invoice: Pick<FinancialInvoice, "invoiceKind" | "paymentType" | "status" | "deletedAt">,
) {
  if (invoice.deletedAt || invoice.status === "DRAFT" || invoice.status === "CANCELLED") {
    return false;
  }

  return (
    (invoice.invoiceKind === "MASTER" && invoice.paymentType === "FULL") ||
    invoice.invoiceKind === "TERMIN"
  );
}

export function normalizeInvoiceBalance(amountValue: MoneyValue, paidValue: MoneyValue) {
  const rawAmount = new Prisma.Decimal(amountValue);
  const amount = rawAmount.lt(0) ? new Prisma.Decimal(0) : rawAmount;
  const rawPaid = new Prisma.Decimal(paidValue);
  const paidAmount = rawPaid.lt(0)
    ? new Prisma.Decimal(0)
    : rawPaid.gt(amount)
      ? amount
      : rawPaid;

  return {
    amount,
    paidAmount,
    remainingAmount: amount.minus(paidAmount),
  };
}

export function summarizeFinancialInvoices(
  invoices: readonly FinancialInvoice[],
  now = new Date(),
) {
  let totalReceivable = new Prisma.Decimal(0);
  let totalCollected = new Prisma.Decimal(0);
  let totalOutstanding = new Prisma.Decimal(0);
  let totalOverdue = new Prisma.Decimal(0);
  let overdueInvoices = 0;
  const overdueDealIds = new Set<string>();

  for (const invoice of invoices) {
    if (!isFinancialInvoice(invoice)) continue;

    const balance = normalizeInvoiceBalance(invoice.amount, invoice.paidAmount);
    totalReceivable = totalReceivable.plus(balance.amount);
    totalCollected = totalCollected.plus(balance.paidAmount);
    totalOutstanding = totalOutstanding.plus(balance.remainingAmount);

    if (
      invoice.dueDate &&
      invoice.dueDate < now &&
      balance.remainingAmount.gt(0)
    ) {
      totalOverdue = totalOverdue.plus(balance.remainingAmount);
      overdueInvoices += 1;
      if (invoice.dealId) overdueDealIds.add(invoice.dealId);
    }
  }

  const receivable = totalReceivable.toNumber();
  const collected = totalCollected.toNumber();
  const outstanding = totalOutstanding.toNumber();
  const overdue = totalOverdue.toNumber();

  return {
    totalReceivable: receivable,
    totalCollected: collected,
    totalOutstanding: outstanding,
    totalOverdue: overdue,
    collectionRate:
      receivable === 0
        ? 0
        : Number(((collected / receivable) * 100).toFixed(2)),
    overdueInvoices,
    overdueDeals: overdueDealIds.size,
  };
}

export function calculateAgingBuckets(
  invoices: readonly FinancialInvoice[],
  now = new Date(),
) {
  const buckets = {
    bucket0to30: new Prisma.Decimal(0),
    bucket31to60: new Prisma.Decimal(0),
    bucket61to90: new Prisma.Decimal(0),
    bucket90plus: new Prisma.Decimal(0),
  };

  for (const invoice of invoices) {
    if (!isFinancialInvoice(invoice) || !invoice.dueDate) continue;

    const balance = normalizeInvoiceBalance(invoice.amount, invoice.paidAmount);
    if (balance.remainingAmount.lte(0)) continue;

    const diffDays = Math.floor(
      (now.getTime() - invoice.dueDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays >= 0 && diffDays <= 30) {
      buckets.bucket0to30 = buckets.bucket0to30.plus(balance.remainingAmount);
    } else if (diffDays <= 60 && diffDays >= 31) {
      buckets.bucket31to60 = buckets.bucket31to60.plus(balance.remainingAmount);
    } else if (diffDays <= 90 && diffDays >= 61) {
      buckets.bucket61to90 = buckets.bucket61to90.plus(balance.remainingAmount);
    } else if (diffDays > 90) {
      buckets.bucket90plus = buckets.bucket90plus.plus(balance.remainingAmount);
    }
  }

  return {
    bucket0to30: buckets.bucket0to30.toNumber(),
    bucket31to60: buckets.bucket31to60.toNumber(),
    bucket61to90: buckets.bucket61to90.toNumber(),
    bucket90plus: buckets.bucket90plus.toNumber(),
  };
}
