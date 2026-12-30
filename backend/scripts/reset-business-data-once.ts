import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const businessTables = [
  '"payments"',
  '"invoice_items"',
  '"invoices"',
  '"invoice_sequences"',
  '"negotiation_requests"',
  '"negotiation_notes"',
  '"transaction_items"',
  '"deals"',
  '"activities"',
  '"communication_logs"',
  '"notifications"',
  '"audit_logs"',
  '"leads"',
  '"lead_sources"',
  '"products"',
  '"services"',
].join(", ");

async function main() {
try {
  const before = await prisma.$transaction(async (tx) => {
    const [{ currentDatabase }] = await tx.$queryRaw<Array<{ currentDatabase: string }>>`SELECT current_database() AS "currentDatabase"`;
    const [users, auths, leads, deals, invoices, payments] = await Promise.all([
      tx.user.count(), tx.auth.count(), tx.lead.count(), tx.deal.count(), tx.invoice.count(), tx.payment.count(),
    ]);
    return { currentDatabase, users, auths, leads, deals, invoices, payments };
  });

  console.log("Database reset scope (no secrets):", before);
  await prisma.$transaction(async (tx) => {
    await tx.$executeRawUnsafe(`TRUNCATE TABLE ${businessTables} RESTART IDENTITY CASCADE`);
  });

  const after = await prisma.$transaction(async (tx) => {
    const [users, auths, leads, deals, invoices, payments, sources, products, services, activities, communications, notifications, auditLogs] = await Promise.all([
      tx.user.count(), tx.auth.count(), tx.lead.count(), tx.deal.count(), tx.invoice.count(), tx.payment.count(),
      tx.leadSource.count(), tx.product.count(), tx.service.count(), tx.activity.count(), tx.communicationLog.count(), tx.notification.count(), tx.auditLog.count(),
    ]);
    return { users, auths, leads, deals, invoices, payments, leadSources: sources, products, services, activities, communications, notifications, auditLogs };
  });
  console.log("Database reset complete:", after);
} finally {
  await prisma.$disconnect();
}
}

void main();
