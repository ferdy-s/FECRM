import { prisma } from "@/lib/prisma";
import {
  calculateAgingBuckets,
  FINANCIAL_INVOICE_WHERE,
  normalizeInvoiceBalance,
  summarizeFinancialInvoices,
} from "@/lib/finance-math";

const financialInvoiceSelect = {
  id: true,
  dealId: true,
  invoiceKind: true,
  paymentType: true,
  status: true,
  amount: true,
  paidAmount: true,
  dueDate: true,
  deletedAt: true,
} as const;

export const collectionService = {
  async markOverdueInvoices() {
    const now = new Date();
    const invoices = await prisma.invoice.findMany({
      where: FINANCIAL_INVOICE_WHERE,
      select: {
        id: true,
        amount: true,
        paidAmount: true,
        dueDate: true,
      },
    });
    const overdueIds = invoices
      .filter((invoice) => {
        const balance = normalizeInvoiceBalance(
          invoice.amount,
          invoice.paidAmount,
        );
        return Boolean(
          invoice.dueDate &&
            invoice.dueDate < now &&
            balance.remainingAmount.gt(0),
        );
      })
      .map((invoice) => invoice.id);

    if (overdueIds.length === 0) return { updated: 0 };

    const result = await prisma.invoice.updateMany({
      where: {
        id: { in: overdueIds },
        status: { not: "OVERDUE" },
      },
      data: { status: "OVERDUE" },
    });

    return { updated: result.count };
  },

  async worklist() {
    const invoices = await prisma.invoice.findMany({
      where: FINANCIAL_INVOICE_WHERE,
      include: {
        deal: {
          include: { lead: true },
        },
      },
      orderBy: [{ dueDate: "asc" }, { issuedAt: "asc" }],
    });

    const now = new Date();

    return invoices.flatMap((invoice) => {
      const balance = normalizeInvoiceBalance(
        invoice.amount,
        invoice.paidAmount,
      );
      if (balance.remainingAmount.lte(0)) return [];

      const isOverdue = Boolean(invoice.dueDate && invoice.dueDate < now);
      const daysOverdue = isOverdue
        ? Math.max(
            1,
            Math.floor(
              (now.getTime() - invoice.dueDate!.getTime()) /
                (1000 * 60 * 60 * 24),
            ),
          )
        : 0;

      const priority = daysOverdue > 90
        ? "CRITICAL"
        : daysOverdue > 30
          ? "HIGH"
          : daysOverdue > 0
            ? "MEDIUM"
            : "LOW";

      return [{
        invoiceId: invoice.id,
        invoiceNumber: invoice.invoiceNumber,
        invoiceKind: invoice.invoiceKind,
        paymentType: invoice.paymentType,
        company: invoice.deal.lead.company,
        customer: invoice.deal.lead.name,
        dueDate: invoice.dueDate,
        status: daysOverdue > 0
          ? "OVERDUE"
          : balance.paidAmount.isZero()
            ? "UNPAID"
            : "PARTIAL",
        amount: balance.amount.toNumber(),
        paidAmount: balance.paidAmount.toNumber(),
        remainingAmount: balance.remainingAmount.toNumber(),
        daysOverdue,
        priority,
      }];
    });
  },

  async agingBuckets() {
    const invoices = await prisma.invoice.findMany({
      where: FINANCIAL_INVOICE_WHERE,
      select: financialInvoiceSelect,
    });

    return calculateAgingBuckets(invoices);
  },

  async collectionDashboard() {
    const invoices = await prisma.invoice.findMany({
      where: FINANCIAL_INVOICE_WHERE,
      select: financialInvoiceSelect,
    });
    const summary = summarizeFinancialInvoices(invoices);

    return {
      ...summary,
      aging: calculateAgingBuckets(invoices),
    };
  },

  async financeKpi() {
    const [summary, paidPayments] = await Promise.all([
      this.collectionDashboard(),
      prisma.payment.findMany({
        where: {
          status: "VERIFIED",
          paidAt: { not: null },
          invoice: { is: FINANCIAL_INVOICE_WHERE },
        },
        select: {
          paidAt: true,
          invoice: { select: { issuedAt: true } },
        },
      }),
    ]);

    const averageCollectionDays = paidPayments.length === 0
      ? 0
      : paidPayments.reduce((sum, payment) => {
          const diffDays = Math.ceil(
            (payment.paidAt!.getTime() - payment.invoice.issuedAt.getTime()) /
              (1000 * 60 * 60 * 24),
          );
          return sum + Math.max(0, diffDays);
        }, 0) / paidPayments.length;

    return {
      dso: summary.totalReceivable === 0
        ? 0
        : Number(
            ((summary.totalOutstanding / summary.totalReceivable) * 365).toFixed(2),
          ),
      collectionRate: summary.collectionRate,
      overdueRate: summary.totalReceivable === 0
        ? 0
        : Number(
            ((summary.totalOverdue / summary.totalReceivable) * 100).toFixed(2),
          ),
      collectionEfficiency:
        summary.totalCollected + summary.totalOverdue === 0
          ? 0
          : Number(
              (
                (summary.totalCollected /
                  (summary.totalCollected + summary.totalOverdue)) *
                100
              ).toFixed(2),
            ),
      averageCollectionDays: Number(averageCollectionDays.toFixed(2)),
    };
  },
};
