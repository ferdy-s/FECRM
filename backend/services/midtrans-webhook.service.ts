
import crypto from "crypto";
import { Prisma } from "@prisma/client";
import {
  badRequest,
  conflict,
  notFound,
} from "@/lib/app-error";
import { prisma } from "@/lib/prisma";
import { paymentService } from "@/services/payment.service";

const SUPPORTED_PAYMENT_TYPES = [
  "qris",
  "bank_transfer",
  "echannel",
];

export const midtransWebhookService = {
  async handle(payload: any) {
    const serverKey = process.env.MIDTRANS_SERVER_KEY;

    if (!serverKey) {
      throw new Error("Midtrans webhook is not configured");
    }

    if (
      !payload ||
      typeof payload.order_id !== "string" ||
      typeof payload.status_code !== "string" ||
      typeof payload.gross_amount !== "string" ||
      typeof payload.signature_key !== "string" ||
      typeof payload.transaction_id !== "string"
    ) {
      throw badRequest("Invalid Midtrans notification payload");
    }

    if (
      !/^\d+(\.\d{1,2})?$/.test(payload.gross_amount) ||
      !Number.isFinite(Number(payload.gross_amount))
    ) {
      throw badRequest("Invalid Midtrans transaction amount");
    }

    const expectedSignature = crypto
      .createHash("sha512")
      .update(
        payload.order_id +
        payload.status_code +
        payload.gross_amount +
        serverKey,
      )
      .digest("hex");

    const expected = Buffer.from(expectedSignature, "hex");
    const received = /^[0-9a-f]{128}$/i.test(payload.signature_key)
      ? Buffer.from(payload.signature_key, "hex")
      : Buffer.alloc(0);

    if (
      received.length !== expected.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      throw badRequest("Invalid Midtrans signature");
    }

    const terminalStatuses = [
      "expire",
      "cancel",
      "deny",
      "failure",
    ];

    if (terminalStatuses.includes(payload.transaction_status)) {
      await prisma.invoice.updateMany({
        where: {
          midtransOrderId: payload.order_id,
          paymentMethod: "QRIS_MIDTRANS",
          status: { not: "PAID" },
        },
        data: {
          qrisUrl: null,
          midtransExpiresAt: new Date(),
        },
      });

      return {
        ignored: true,
        gatewayStatus: payload.transaction_status,
      };
    }

    if (
      payload.transaction_status !== "settlement" &&
      payload.transaction_status !== "capture"
    ) {
      return { ignored: true };
    }

    if (
      payload.transaction_status === "capture" &&
      payload.fraud_status &&
      payload.fraud_status !== "accept"
    ) {
      return { ignored: true };
    }

    if (
      !SUPPORTED_PAYMENT_TYPES.includes(payload.payment_type)
    ) {
      throw conflict("Unsupported Midtrans payment method");
    }

    const invoice = await prisma.invoice.findFirst({
      where: {
        midtransOrderId: payload.order_id,
        paymentMethod: "QRIS_MIDTRANS",
      },
    });

    if (!invoice) {
      throw notFound("Invoice not found for this Midtrans order");
    }

    const receivedAmount = new Prisma.Decimal(
      payload.gross_amount,
    );

    if (
      !receivedAmount.isFinite() ||
      !receivedAmount.gt(0) ||
      receivedAmount.gt(invoice.remainingAmount)
    ) {
      throw conflict(
        "Midtrans payment amount does not match the invoice balance",
      );
    }

    const existingPayment = await prisma.payment.findFirst({
      where: {
        midtransTransactionId: payload.transaction_id,
      },
    });

    if (existingPayment) {
      if (existingPayment.status === "PENDING") {
        await paymentService.verify(
          existingPayment.id,
          "VERIFIED",
          null,
          true,
        );

        return { recovered: true };
      }

      return { duplicated: true };
    }

    const payment = await prisma.payment.create({
      data: {
        invoiceId: invoice.id,
        amount: receivedAmount,
        paymentMethod: "QRIS_MIDTRANS",
        status: "PENDING",
        referenceNumber: payload.order_id,
        midtransTransactionId: payload.transaction_id,
        gatewayResponse: payload,
      },
    });

    await paymentService.verify(
      payment.id,
      "VERIFIED",
      null,
      true,
    );

    return {
      success: true,
      paymentType: payload.payment_type,
    };
  },
};
