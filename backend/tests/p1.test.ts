import assert from "node:assert/strict";
import test from "node:test";
import { Prisma } from "@prisma/client";
import { isSessionCurrent, type SessionAccount } from "@/lib/auth-policy";
import { badRequest } from "@/lib/app-error";
import { calculateInvoiceProgress } from "@/lib/payment-math";
import {
  calculateAgingBuckets,
  isFinancialInvoice,
  summarizeFinancialInvoices,
} from "@/lib/finance-math";
import { withError } from "@/middlewares/error.middleware";
import { findWindowsBrowserExecutable } from "@/lib/browser-executable";
import { canCreateInvoiceForDeal } from "@/lib/invoice-policy";

const claims = {
  userId: "user-1",
  role: "ADMIN",
  tokenVersion: 3,
};

const activeAccount: SessionAccount = {
  id: "user-1",
  role: "ADMIN",
  isActive: true,
  deletedAt: null,
  auth: { tokenVersion: 3 },
};

test("session policy accepts a current active account", () => {
  assert.equal(isSessionCurrent(claims, activeAccount), true);
});

test("session policy rejects role, token version, and account status changes", () => {
  assert.equal(
    isSessionCurrent(claims, { ...activeAccount, role: "SALES" }),
    false,
  );
  assert.equal(
    isSessionCurrent(claims, {
      ...activeAccount,
      auth: { tokenVersion: 4 },
    }),
    false,
  );
  assert.equal(
    isSessionCurrent(claims, { ...activeAccount, isActive: false }),
    false,
  );
  assert.equal(isSessionCurrent(claims, null), false);
});

test("payment math calculates partial and fully paid invoice states", () => {
  const partial = calculateInvoiceProgress(
    new Prisma.Decimal("100.00"),
    new Prisma.Decimal("20.00"),
    new Prisma.Decimal("30.00"),
  );
  assert.equal(partial.paidAmount.toFixed(2), "50.00");
  assert.equal(partial.remainingAmount.toFixed(2), "50.00");
  assert.equal(partial.status, "PARTIAL");

  const paid = calculateInvoiceProgress(
    new Prisma.Decimal("100.00"),
    new Prisma.Decimal("75.00"),
    new Prisma.Decimal("25.00"),
  );
  assert.equal(paid.remainingAmount.toFixed(2), "0.00");
  assert.equal(paid.status, "PAID");
});

test("payment math rejects zero and overpayment", () => {
  assert.throws(
    () =>
      calculateInvoiceProgress(
        new Prisma.Decimal("100"),
        new Prisma.Decimal("10"),
        new Prisma.Decimal("0"),
      ),
    { message: "Payment exceeds invoice amount or is not positive" },
  );
  assert.throws(
    () =>
      calculateInvoiceProgress(
        new Prisma.Decimal("100"),
        new Prisma.Decimal("90"),
        new Prisma.Decimal("20"),
      ),
    { message: "Payment exceeds invoice amount or is not positive" },
  );
});

test("financial summary excludes termin master and cancelled invoices", () => {
  const now = new Date("2026-12-29T12:00:00.000Z");
  const invoices = [
    {
      id: "full",
      dealId: "deal-full",
      invoiceKind: "MASTER",
      paymentType: "FULL",
      status: "PAID",
      amount: "100.00",
      paidAmount: "100.00",
      dueDate: new Date("2026-12-01T00:00:00.000Z"),
    },
    {
      id: "termin-master",
      dealId: "deal-termin",
      invoiceKind: "MASTER",
      paymentType: "TERMIN",
      status: "PARTIAL",
      amount: "250.00",
      paidAmount: "80.00",
      dueDate: new Date("2026-12-01T00:00:00.000Z"),
    },
    {
      id: "term-one",
      dealId: "deal-termin",
      invoiceKind: "TERMIN",
      paymentType: "TERMIN",
      status: "PARTIAL",
      amount: "100.00",
      paidAmount: "80.00",
      dueDate: new Date("2026-12-20T00:00:00.000Z"),
    },
    {
      id: "term-two",
      dealId: "deal-termin",
      invoiceKind: "TERMIN",
      paymentType: "TERMIN",
      status: "OVERDUE",
      amount: "150.00",
      paidAmount: "0.00",
      dueDate: new Date("2026-11-01T00:00:00.000Z"),
    },
    {
      id: "cancelled",
      dealId: "deal-cancelled",
      invoiceKind: "MASTER",
      paymentType: "FULL",
      status: "CANCELLED",
      amount: "50.00",
      paidAmount: "0.00",
      dueDate: new Date("2026-11-01T00:00:00.000Z"),
    },
  ] as const;

  assert.equal(isFinancialInvoice(invoices[1]), false);
  const summary = summarizeFinancialInvoices(invoices, now);
  assert.equal(summary.totalReceivable, 350);
  assert.equal(summary.totalCollected, 180);
  assert.equal(summary.totalOutstanding, 170);
  assert.equal(summary.totalOverdue, 170);
  assert.equal(summary.overdueInvoices, 2);
  assert.equal(summary.overdueDeals, 1);
  assert.equal(summary.collectionRate, 51.43);

  const aging = calculateAgingBuckets(invoices, now);
  assert.equal(aging.bucket0to30, 20);
  assert.equal(aging.bucket31to60, 150);
  assert.equal(
    summary.totalReceivable,
    summary.totalCollected + summary.totalOutstanding,
  );
});

test("PDF browser resolver honors explicit Windows path and falls back to Chrome", () => {
  const configured = "C:\\tools\\chrome.exe";
  assert.equal(
    findWindowsBrowserExecutable(
      { CHROME_EXECUTABLE_PATH: configured },
      (candidate) => candidate === configured,
    ),
    configured,
  );

  const fallback = "C:\\Users\\dev\\AppData\\Local";
  const expectedChrome = `${fallback}\\Google\\Chrome\\Application\\chrome.exe`;
  assert.equal(
    findWindowsBrowserExecutable(
      { LOCALAPPDATA: fallback },
      (candidate) => candidate === expectedChrome,
    ),
    expectedChrome,
  );

  assert.equal(findWindowsBrowserExecutable({}, () => false), null);
});

test("invoice creation permits finance/admin and only assigned sales", () => {
  assert.equal(canCreateInvoiceForDeal("FINANCE", "sales-1", "finance-1"), true);
  assert.equal(canCreateInvoiceForDeal("ADMIN", "sales-1", "admin-1"), true);
  assert.equal(canCreateInvoiceForDeal("SALES", "sales-1", "sales-1"), true);
  assert.equal(canCreateInvoiceForDeal("SALES", "sales-1", "sales-2"), false);
  assert.equal(canCreateInvoiceForDeal("MANAGER", "sales-1", "manager-1"), false);
});

test("error middleware returns safe structured client errors", async () => {
  const handler = withError(async () => {
    throw badRequest("Invalid input");
  });

  const response = await handler(
    new Request("http://localhost/api/test"),
    undefined,
  );
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    code: "BAD_REQUEST",
    message: "Invalid input",
  });
});
