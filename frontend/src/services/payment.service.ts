import { api, getAllPages } from "./api";

import type { Payment } from "@/types/payment";

import type {
  UploadPaymentRequest,
  UploadPaymentResponse,
} from "@/types/create-payment";

import type {
  VerifyPaymentRequest,
  VerifyPaymentResponse,
} from "@/types/verify-payment";

import type {
  RejectPaymentRequest,
  RejectPaymentResponse,
} from "@/types/reject-payment";

//////////////////////////////////////////////////////
// QRIS
//////////////////////////////////////////////////////

export interface GenerateQrisResponse {
  invoiceId: string;
  invoiceNumber: string;
  amount: number;
  orderId: string;
  qrisUrl: string;
  token: string;
}

//////////////////////////////////////////////////////
// SERVICE
//////////////////////////////////////////////////////

export const paymentService = {
  
async getPaymentProofBlob(proofUrl: string): Promise<Blob> {
  const route = proofUrl.replace(
    /^\/api(?=\/payments\/proofs\/)/,
    "",
  );

  const response = await api.get(route, {
    responseType: "blob",
  });

  return response.data;
},

async downloadPaymentProof(proofUrl: string): Promise<void> {
  const blob = await this.getPaymentProofBlob(proofUrl);
  const objectUrl = URL.createObjectURL(blob);

  const extension = blob.type === "application/pdf"
    ? "pdf"
    : blob.type === "image/png"
      ? "png"
      : blob.type === "image/webp"
        ? "webp"
        : "jpg";

  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = `payment-proof-${Date.now()}.${extension}`;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 60_000);
},


  //////////////////////////////////////////////////////
  // GENERATE QRIS
  //////////////////////////////////////////////////////

  async generateQris(
    invoiceId: string,
  ): Promise<GenerateQrisResponse> {
    const response = await api.post(
      "/payments/qris",
      {
        invoiceId,
      },
    );

    return response.data.data;
  },

  //////////////////////////////////////////////////////
// DETAIL
//////////////////////////////////////////////////////

async getPayment(
  paymentId: string,
): Promise<Payment> {
  const response = await api.get(
    `/payments/${paymentId}`,
  );

  return response.data.data;
},

  //////////////////////////////////////////////////////
  // LIST
  //////////////////////////////////////////////////////

  async getPayments(): Promise<Payment[]> {
    return getAllPages<Payment>("/payments");
  },

  //////////////////////////////////////////////////////
  // UPLOAD
  //////////////////////////////////////////////////////

  async uploadPayment(
    payload: UploadPaymentRequest,
  ): Promise<UploadPaymentResponse> {
    const form = new FormData();
    form.set("invoiceId", payload.invoiceId);
    form.set("amount", String(payload.amount));
    form.set("proofFile", payload.proofFile);
    if (payload.referenceNumber) form.set("referenceNumber", payload.referenceNumber);
    const response = await api.post(
      "/payments",
      form,
    );

    return response.data.data;
  },

  //////////////////////////////////////////////////////
  // VERIFY
  //////////////////////////////////////////////////////

  async verifyPayment(
    payload: VerifyPaymentRequest,
  ): Promise<VerifyPaymentResponse> {
    const response = await api.patch(
      "/payments/verify",
      payload,
    );

    return response.data.data;
  },

  //////////////////////////////////////////////////////
  // REJECT
  //////////////////////////////////////////////////////

 async rejectPayment(
  payload: RejectPaymentRequest,
): Promise<RejectPaymentResponse> {
  const response = await api.put(
    `/payments/reject/${payload.paymentId}`,
    {
      reason: payload.reason,
    },
  );

  return response.data.data;
},
};
