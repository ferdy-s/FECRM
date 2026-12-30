"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CreditCard,
  Download,
  Eye,
  ExternalLink,
  FileText,
  Landmark,
  ReceiptText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import type { Payment } from "@/types/payment";
import { paymentService } from "@/services/payment.service";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

import { PaymentMethodBadge } from "./payment-method-badge";
import { PaymentStatusBadge } from "./payment-status-badge";

interface PaymentDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: Payment | null;
}

export function PaymentDetailDialog({
  open,
  onOpenChange,
  payment,
}: PaymentDetailDialogProps) {
  const [proofLoading, setProofLoading] = useState(false);
  const [proofViewing, setProofViewing] = useState(false);
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
const [proofPreviewLoading, setProofPreviewLoading] = useState(false);
const [proofPreviewError, setProofPreviewError] = useState(false);


const proofUrl = payment?.proofUrl ?? null;

useEffect(() => {
  if (!open || !proofUrl) return;

  let cancelled = false;
  let objectUrl: string | null = null;

  const loadProofPreview = async () => {
    try {
      const blob = await paymentService.getPaymentProofBlob(proofUrl);

      if (!blob.type.startsWith("image/")) {
        throw new Error("Unsupported preview format");
      }

      objectUrl = URL.createObjectURL(blob);

      if (!cancelled) {
        setProofPreviewUrl(objectUrl);
      }
    } catch {
      if (!cancelled) {
        setProofPreviewError(true);
      }
    } finally {
      if (!cancelled) {
        setProofPreviewLoading(false);
      }
    }
  };

  void loadProofPreview();

  return () => {
    cancelled = true;

    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  };
}, [open, proofUrl]);

  async function viewProof(proofUrl: string) {
  // Open synchronously to avoid browser popup blocking.
  const previewWindow = window.open("about:blank", "_blank");

  if (!previewWindow) {
    toast.error("Please allow pop-ups to view payment proof.");
    return;
  }

  previewWindow.document.title = "Loading payment proof...";
  previewWindow.document.body.innerHTML =
    "<p style='font-family:sans-serif;padding:24px'>Loading payment proof...</p>";

  setProofViewing(true);

  try {
    const blob = await paymentService.getPaymentProofBlob(proofUrl);

    const isImage = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ].includes(blob.type);

    const isPdf = blob.type === "application/pdf";

    if (!isImage && !isPdf) {
      throw new Error("Unsupported payment proof format");
    }

    const objectUrl = URL.createObjectURL(blob);

    previewWindow.location.href = objectUrl;

    // Keep the object URL available while the preview tab is open.
    previewWindow.addEventListener("beforeunload", () => {
      URL.revokeObjectURL(objectUrl);
    }, { once: true });

    toast.success("Payment proof opened successfully.");
  } catch {
    previewWindow.close();
    toast.error("Payment proof could not be opened. Please try again.");
  } finally {
    setProofViewing(false);
  }
}

async function downloadProof(proofUrl: string) {
  setProofLoading(true);

  try {
    await paymentService.downloadPaymentProof(proofUrl);
    toast.success("Payment proof downloaded successfully.");
  } catch {
    toast.error("Payment proof could not be downloaded. Please try again.");
  } finally {
    setProofLoading(false);
  }
}
  //////////////////////////////////////////////////////
  // MEMO
  //////////////////////////////////////////////////////
  //////////////////////////////////////////////////////
  // FORMATTERS
  //////////////////////////////////////////////////////

  function formatCurrency(
    value?: number,
  ) {
    if (value == null)
      return "-";

    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      },
    ).format(value);
  }

  function formatDate(
    value?: string | null,
  ) {
    if (!value) return "-";

    return new Intl.DateTimeFormat(
      "id-ID",
      {
        dateStyle: "medium",
        timeStyle: "short",
      },
    ).format(
      new Date(value),
    );
  }

  //////////////////////////////////////////////////////
  // EMPTY
  //////////////////////////////////////////////////////

  if (!payment) {
    return (
      <Dialog
        open={open}
        onOpenChange={
          onOpenChange
        }
      >
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              Payment Detail
            </DialogTitle>

            <DialogDescription>
              Payment data not found.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }


  // RENDER
  //////////////////////////////////////////////////////

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
  fixed
  left-1/2
  top-1/2
  z-50
  flex
  -translate-x-1/2
  -translate-y-1/2
  flex-col
  w-[calc(100vw-2rem)]
  max-w-[1200px]
  sm:max-w-[1200px]
  h-[min(88dvh,900px)]
  max-h-[88dvh]
  overflow-hidden
  p-0
  gap-0
  rounded-xl
"
      >
        {/* FIXED HEADER */}
        <DialogHeader className="shrink-0 border-b px-4 py-4 sm:px-6">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <ReceiptText className="h-5 w-5" />
            Payment Detail
          </DialogTitle>

          <DialogDescription className="text-sm">
            Complete payment information, invoice information,
            verification history, and gateway transaction.
          </DialogDescription>
        </DialogHeader>

        {/* CONTENT AREA */}
        <ScrollArea
          className="
            min-h-0
            flex-1
            lg:overflow-hidden
          "
        >
          <div
            className="
  grid
  grid-cols-1
  gap-5
  p-4
  sm:p-6
  lg:grid-cols-2
  lg:gap-6
  lg:overflow-hidden
"
          >
            {/* PAYMENT INFORMATION */}
            <Card className="min-w-0">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  Payment Information
                </CardTitle>

                <CardDescription>
                  Payment transaction detail.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Payment ID
                  </p>
                  <p className="break-all text-sm font-medium">
                    {payment.id}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Amount
                  </p>
                  <p className="text-lg font-semibold">
                    {formatCurrency(payment.amount)}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Payment Method
                  </p>
                  <PaymentMethodBadge method={payment.paymentMethod} />
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Payment Status
                  </p>
                  <PaymentStatusBadge status={payment.status} />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Reference Number
                  </p>
                  <p className="break-all text-sm font-medium">
                    {payment.referenceNumber ?? "-"}
                  </p>
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Transaction ID
                  </p>
                  <p className="break-all text-sm font-medium">
                    {payment.midtransTransactionId ?? "-"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Uploaded At
                  </p>
                  <p className="text-sm">
                    {formatDate(payment.createdAt)}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Paid At
                  </p>
                  <p className="text-sm">
                    {payment.paidAt
                      ? formatDate(payment.paidAt)
                      : "-"}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* INVOICE INFORMATION */}
            <Card className="min-w-0">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  Invoice Information
                </CardTitle>

                <CardDescription>
                  Related invoice summary.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Invoice Number
                  </p>
                  <p className="break-all text-sm font-semibold">
                    {payment.invoice?.invoiceNumber ?? "-"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Invoice Status
                  </p>
                  <Badge variant="outline">
                    {payment.invoice?.status ?? "-"}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Invoice Type
                  </p>
                  <Badge variant="secondary">
                    {payment.invoice?.invoiceKind ?? "-"}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Payment Type
                  </p>
                  <Badge variant="secondary">
                    {payment.invoice?.paymentType ?? "-"}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Invoice Amount
                  </p>
                  <p className="text-sm font-medium">
                    {payment.invoice
                      ? formatCurrency(payment.invoice.amount)
                      : "-"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Paid Amount
                  </p>
                  <p className="text-sm font-medium text-green-600">
                    {payment.invoice
                      ? formatCurrency(payment.invoice.paidAmount)
                      : "-"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Remaining Amount
                  </p>
                  <p className="text-sm font-medium text-red-600">
                    {payment.invoice
                      ? formatCurrency(payment.invoice.remainingAmount)
                      : "-"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Due Date
                  </p>
                  <p className="text-sm">
                    {payment.invoice?.dueDate
                      ? formatDate(payment.invoice.dueDate)
                      : "-"}
                  </p>
                </div>

                {payment.invoice?.percent != null && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Termin Percentage
                    </p>
                    <p className="text-sm font-medium">
                      {payment.invoice.percent}%
                    </p>
                  </div>
                )}

                {payment.invoice?.qrisUrl && (
                  <div className="space-y-1 sm:col-span-2">
                    <p className="text-xs text-muted-foreground">
                      QRIS URL
                    </p>

                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={payment.invoice.qrisUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open QRIS
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* UPLOADED AND VERIFIED BY */}
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Card className="min-w-0">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <UserRound className="h-4 w-4 text-muted-foreground" />
                    Uploaded By
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  {payment.uploader ? (
                    <>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Name
                        </p>
                        <p className="wrap-break-word text-sm font-medium">
                          {payment.uploader.name}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Email
                        </p>
                        <p className="break-all text-sm">
                          {payment.uploader.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Role
                        </p>
                        <Badge variant="secondary">
                          {payment.uploader.role}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Uploaded At
                        </p>
                        <p className="text-sm">
                          {formatDate(payment.createdAt)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Uploaded automatically by payment gateway.
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="min-w-0">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                    Verified By
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  {payment.verifier ? (
                    <>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Name
                        </p>
                        <p className="break-words text-sm font-medium">
                          {payment.verifier.name}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Email
                        </p>
                        <p className="break-all text-sm">
                          {payment.verifier.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Role
                        </p>
                        <Badge variant="secondary">
                          {payment.verifier.role}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Verified At
                        </p>
                        <p className="text-sm">
                          {payment.verifiedAt
                            ? formatDate(payment.verifiedAt)
                            : "-"}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Payment has not been verified.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
            {/* PAYMENT PROOF PREVIEW */}
<Card className="min-w-0 h-full overflow-hidden lg:row-span-1">
  <CardHeader className="pb-3">
    <CardTitle className="text-base flex items-center gap-2">
      <ReceiptText className="h-4 w-4" />
      Payment Proof
    </CardTitle>

    <CardDescription>
      Uploaded payment evidence preview.
    </CardDescription>
  </CardHeader>

  <CardContent className="space-y-4">
    <div className="
      relative
      flex
      items-center
      justify-center
      min-h-[220px]
      lg:min-h-[300px]
      rounded-lg
      border
      bg-muted/30
      overflow-hidden
    ">
      {proofPreviewLoading ? (
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm">Loading preview...</p>
        </div>
      ) : proofPreviewUrl ? (
       <Image
  src={proofPreviewUrl}
  alt="Payment proof preview"
  width={1000}
  height={1000}
  unoptimized
  className="h-full max-h-105 w-full object-contain p-2"
/>
      ) : (
        <div className="flex flex-col items-center gap-2 p-6 text-center">
          <ReceiptText className="h-10 w-10 text-muted-foreground" />

          <p className="text-sm font-medium">
            {proofPreviewError
              ? "Preview unavailable"
              : "No payment proof available"}
          </p>

          <p className="text-xs text-muted-foreground">
            {proofPreviewError
              ? "The uploaded file could not be previewed."
              : "Payment evidence will appear here."}
          </p>
        </div>
      )}
    </div>

    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={!payment.proofUrl || proofViewing || proofLoading}
        onClick={() => void viewProof(payment.proofUrl!)}
      >
        <Eye className="mr-2 h-4 w-4" />
        View Proof
      </Button>

      <Button
        variant="default"
        size="sm"
        disabled={!payment.proofUrl || proofLoading || proofViewing}
        onClick={() => void downloadProof(payment.proofUrl!)}
      >
        <Download className="mr-2 h-4 w-4" />
        Download
      </Button>
    </div>
  </CardContent>
</Card>

            {/* REJECTION REASON */}
            {payment.status === "REJECTED" &&
              payment.rejectionReason && (
                <Card className="min-w-0 border-destructive/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      Finance Rejection Reason
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="break-words text-sm">
                      {payment.rejectionReason}
                    </p>
                  </CardContent>
                </Card>
              )}

            {/* MIDTRANS GATEWAY */}
            {payment.gatewayResponse && (
              <Card className="min-w-0 lg:col-span-2 xl:col-span-2">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Landmark className="h-4 w-4 text-muted-foreground" />
                    Midtrans Gateway
                  </CardTitle>
                  <CardDescription>
                    Gateway settlement information.
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      label: "Transaction ID",
                      value: payment.gatewayResponse.transaction_id,
                    },
                    {
                      label: "Order ID",
                      value: payment.gatewayResponse.order_id,
                    },
                    {
                      label: "Payment Type",
                      value: payment.gatewayResponse.payment_type,
                    },
                    {
                      label: "Currency",
                      value: payment.gatewayResponse.currency,
                    },
                    {
                      label: "Gross Amount",
                      value: formatCurrency(
                        Number(payment.gatewayResponse.gross_amount)
                      ),
                    },
                    {
                      label: "Status",
                      value: payment.gatewayResponse.transaction_status,
                    },
                    {
                      label: "Issuer",
                      value: payment.gatewayResponse.issuer,
                    },
                    {
                      label: "Acquirer",
                      value: payment.gatewayResponse.acquirer,
                    },
                    {
                      label: "Fraud Status",
                      value: payment.gatewayResponse.fraud_status,
                    },
                    {
                      label: "Settlement",
                      value: payment.gatewayResponse.settlement_time,
                    },
                    {
                      label: "Transaction Time",
                      value: payment.gatewayResponse.transaction_time,
                    },
                    {
                      label: "Expired",
                      value: payment.gatewayResponse.expiry_time,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="min-w-0 space-y-1"
                    >
                      <p className="text-xs text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="break-all text-sm font-medium">
                        {item.value ?? "-"}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* CUSTOMER */}
            {payment.gatewayResponse?.customer_details && (
              <Card className="min-w-0">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <UserRound className="h-4 w-4 text-muted-foreground" />
                    Customer
                  </CardTitle>
                  <CardDescription>
                    Customer information from Midtrans.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Full Name
                    </p>
                    <p className="break-words text-sm font-medium">
                      {payment.gatewayResponse.customer_details.full_name ?? "-"}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Email
                    </p>
                    <p className="break-all text-sm">
                      {payment.gatewayResponse.customer_details.email ?? "-"}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Phone
                    </p>
                    <p className="text-sm">
                      {payment.gatewayResponse.customer_details.phone ?? "-"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>

        {/* FIXED FOOTER */}
        <DialogFooter
          className="
            shrink-0
            border-t
            bg-background
            px-4
            py-3
            sm:px-6
          "
        >
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default PaymentDetailDialog;
