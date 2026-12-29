import type { Prisma } from "@prisma/client";

export const invoiceNumberService = {
  async generateMasterInvoiceNumber(tx: Prisma.TransactionClient) {
    const year = new Date().getFullYear();
    const sequence = await tx.invoiceSequence.upsert({
      where: { year },
      create: { year, nextSequence: 1 },
      update: { nextSequence: { increment: 1 } },
      select: { nextSequence: true },
    });

    return `INV-${year}-${String(sequence.nextSequence).padStart(4, "0")}`;
  },

  generateTerminInvoiceNumber(masterInvoiceNumber: string, index: number) {
    return `${masterInvoiceNumber}-T${index}`;
  },
};
