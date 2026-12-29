import { prisma } from "@/lib/prisma";
import { collectionService } from "@/services/collection.service";
import { summarizeFinancialInvoices } from "@/lib/finance-math";

export const reportService = {

  async pipelineOverview() {

    const [
      totalLead,
      totalNegotiation,
      totalWon,
      totalLost,
    ] = await Promise.all([

      prisma.lead.count(),

      prisma.lead.count({
        where: {
          status: "NEGOTIATION",
        },
      }),

      prisma.lead.count({
        where: {
          status: "WON",
        },
      }),

      prisma.lead.count({
        where: {
          status: "LOST",
        },
      }),

    ]);

    return {
      totalLead,
      totalNegotiation,
      totalWon,
      totalLost,
    };
  },

  async conversionRate() {

    const totalLead =
      await prisma.lead.count();

    const totalWon =
      await prisma.lead.count({
        where: {
          status: "WON",
        },
      });

    const conversionRate =
      totalLead === 0
        ? 0
        : (totalWon / totalLead) * 100;

    return {
      totalLead,
      totalWon,
      conversionRate:
        Number(conversionRate.toFixed(2)),
    };
  },

  async salesPerformance() {

    const salesUsers =
      await prisma.user.findMany({
        where: {
          role: "SALES",
        },

        include: {
          dealsAssigned: {
            include: { invoices: true },
          },
        },
      });

    return salesUsers.map((user) => {

      const totalDeals =
        user.dealsAssigned.length;

      const activeDeals =
        user.dealsAssigned;

      const pipelineValue =
  activeDeals.reduce(
    (sum, deal) =>
      sum + Number(deal.value),
    0
  );

      const finance = summarizeFinancialInvoices(
        activeDeals.flatMap((deal) => deal.invoices),
      );

      return {
        salesId: user.id,
        salesName: user.name,

        totalDeals,

        pipelineValue,

        collectedRevenue: finance.totalCollected,

        outstandingRevenue: finance.totalOutstanding,
      };
    });
  },

  async collectionRevenue() {
    const summary = await collectionService.collectionDashboard();

    return {
      collectedRevenue: summary.totalCollected,
    };
  },

  async outstandingRevenue() {
    const summary = await collectionService.collectionDashboard();

    return {
      outstandingRevenue: summary.totalOutstanding,
    };
  },

  async collectionRate() {
    const summary = await collectionService.collectionDashboard();

    return {
      totalRevenue: summary.totalReceivable,
      collectedRevenue: summary.totalCollected,
      collectionRate: summary.collectionRate,
    };
  },

  async collectionDashboard() {
    const summary = await collectionService.collectionDashboard();
    return {
      receivable: summary.totalReceivable,
      collected: summary.totalCollected,
      outstanding: summary.totalOutstanding,
      overdue: summary.totalOverdue,
      collectionRate: summary.collectionRate,
      overdueInvoices: summary.overdueInvoices,
      overdueDeals: summary.overdueDeals,
    };
  },

  async sourceEffectiveness() {

    const sources =
      await prisma.leadSource.findMany({
        include: {
          leads: true,
        },
      });

    return sources.map((source) => {

      const totalLead =
        source.leads.length;

      const totalWon =
        source.leads.filter(
          (lead) => lead.status === "WON"
        ).length;

      const conversionRate =
        totalLead === 0
          ? 0
          : (totalWon / totalLead) * 100;

      return {
        sourceId: source.id,
        sourceName: source.name,
        totalLead,
        totalWon,
        conversionRate:
          Number(conversionRate.toFixed(2)),
      };
    });
  },
};
