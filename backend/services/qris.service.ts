
import { prisma } from "@/lib/prisma";
import { snap } from "@/lib/midtrans";
import {
  badRequest,
  conflict,
  forbidden,
  notFound,
} from "@/lib/app-error";

const QRIS_MAX_AMOUNT = 10_000_000;

const VA_PAYMENT_METHODS = ["bank_transfer"];

export const qrisService = {
  async generate(
    invoiceId: string,
    user: { userId: string; role: string },
  ) {
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        deal: {
          include: { lead: true },
        },
      },
    });

    if (!invoice) throw notFound("Invoice not found");

    if (
      user.role === "SALES" &&
      invoice.deal.assignedTo !== user.userId
    ) {
      throw forbidden("You are not assigned to this deal");
    }

    if (invoice.paymentMethod !== "QRIS_MIDTRANS") {
      throw badRequest("Invoice is not configured for Midtrans");
    }

    if (
      invoice.invoiceKind === "MASTER" &&
      invoice.paymentType === "TERMIN"
    ) {
      throw badRequest("Master termin invoice cannot be paid");
    }

    if (invoice.status === "PAID") {
      throw conflict("Invoice already paid");
    }

    const grossAmount = Math.round(
      Number(invoice.remainingAmount),
    );

    if (!Number.isSafeInteger(grossAmount) || grossAmount <= 0) {
      throw badRequest("Invalid invoice amount");
    }

    // Reuse an existing active checkout.
    if (
      invoice.qrisUrl &&
      invoice.midtransExpiresAt &&
      invoice.midtransExpiresAt > new Date()
    ) {
      return {
        invoiceId: invoice.id,
        invoiceNumber: invoice.invoiceNumber,
        amount: grossAmount,
        orderId: invoice.midtransOrderId,
        qrisUrl: invoice.qrisUrl,
        token: null,
      };
    }

    const orderId =
      `${invoice.invoiceNumber}-${Date.now()}`;

    // QRIS is offered only within its configured transaction limit.
    // VA remains available for every supported invoice amount.
    const enabledPayments =
      grossAmount <= QRIS_MAX_AMOUNT
        ? [...VA_PAYMENT_METHODS, "other_qris"]
        : VA_PAYMENT_METHODS;

    const transaction = await snap.createTransaction({
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },

      enabled_payments: enabledPayments,

      expiry: {
        unit: "day",
        duration: 7,
      },

      customer_details: {
        first_name: invoice.deal.lead.name,
        email: invoice.deal.lead.email ?? undefined,
        phone: invoice.deal.lead.phone ?? undefined,
      },
    });

    await prisma.invoice.update({
      where: { id: invoice.id },
      data: {
        midtransOrderId: orderId,
        qrisUrl: transaction.redirect_url,
        midtransExpiresAt: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        ),
      },
    });

    return {
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      amount: grossAmount,
      orderId,
      qrisUrl: transaction.redirect_url,
      token: transaction.token,
    };
  },
};
