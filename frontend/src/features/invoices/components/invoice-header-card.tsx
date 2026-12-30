"use client";

import {
  Calendar,
  CreditCard,
  FileText,
  Landmark,
  QrCode,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { UploadPaymentDialog } from "@/features/deals/components/upload-payment-dialog";

import type {
  Invoice,
} from "@/types/invoice";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Button,
} from "@/components/ui/button";

import {
  Separator,
} from "@/components/ui/separator";

import {
  useGenerateQris,
} from "@/hooks/use-generate-qris";
import { useDownloadInvoice } from "@/hooks/use-download-invoice";
import { useRole } from "@/hooks/use-role";

interface Props {
  invoice: Invoice;
}

function formatDate(
  value: string |null,
) {

  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    },
  );

}

export function InvoiceHeaderCard({
  invoice,
}: Props) {

  const generateQris =
    useGenerateQris();
  const downloadPdf = useDownloadInvoice();
  const role = useRole();
  const [uploadOpen, setUploadOpen] = useState(false);
  const canStartGatewayPayment = role === "ADMIN" || role === "FINANCE" || role === "SALES";
  const canSubmitTransfer = role === "ADMIN" || role === "SALES";
  const pendingManualProof = invoice.payments?.some((payment) => payment.paymentMethod === "MANUAL_TRANSFER" && payment.status === "PENDING") ?? false;
  const latestRejection = invoice.payments?.filter((payment) => payment.paymentMethod === "MANUAL_TRANSFER" && payment.status === "REJECTED").sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
  const qrisIsCurrent = Boolean(invoice.qrisUrl && invoice.midtransExpiresAt && new Date(invoice.midtransExpiresAt).getTime() > Date.now());

  return (

    <Card>

      <CardContent className="min-w-0 p-4 sm:p-6">

        <div
          className="
            flex
            flex-col
            gap-6
            sm:flex-row
            xl:items-center
            xl:justify-between
          "
        >

          <div className="min-w-0">

            <h1
              className="
                break-all
                text-2xl
                sm:text-3xl
                font-bold
                tracking-tight
              "
            >
              {invoice.invoiceNumber ?? "-"}
            </h1>

            <p className="text-muted-foreground">
              Invoice Detail
            </p>

          </div>

          <div
            className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3"
          >

            <Button
              variant="outline"
              className="w-full sm:w-auto"
              disabled={downloadPdf.isPending}
              onClick={() => downloadPdf.mutate(invoice.id)}
            >

                <FileText
                  className="
                    mr-2
                    h-4
                    w-4
                  "
                />

                {downloadPdf.isPending ? "Preparing PDF..." : "Download Invoice PDF"}

            </Button>

            {canSubmitTransfer && invoice.paymentMethod === "MANUAL_TRANSFER" && invoice.status !== "PAID" && invoice.status !== "CANCELLED" && !(invoice.invoiceKind === "MASTER" && invoice.paymentType === "TERMIN") && (
              pendingManualProof ? <p className="self-center text-sm text-muted-foreground">Transfer proof is awaiting Finance review.</p> : <Button variant="outline" className="w-full sm:w-auto" onClick={() => setUploadOpen(true)}><Landmark className="mr-2 h-4 w-4" />Upload transfer proof</Button>
            )}

            {canStartGatewayPayment && invoice.paymentMethod ===
              "QRIS_MIDTRANS" &&

              invoice.status !==
                "PAID" &&

              invoice.status !==
                "CANCELLED" &&

              !(
                invoice.invoiceKind ===
                  "MASTER" &&
                invoice.paymentType ===
                  "TERMIN"
              ) && (

                <Button
                  className="w-full sm:w-auto"
                  variant={qrisIsCurrent ? "outline" : "default"}
                  onClick={() => qrisIsCurrent ? window.open(invoice.qrisUrl!, "_blank", "noopener,noreferrer") : generateQris.mutate(invoice.id, { onSuccess: () => toast.success("Midtrans checkout is ready. Select Open Midtrans checkout to continue.") })}
                  disabled={
                    generateQris.isPending
                  }
                >

                  <QrCode
                    className="
                      mr-2
                      h-4
                      w-4
                    "
                  />

                  {generateQris.isPending ? "Preparing checkout..." : qrisIsCurrent ? "Open Midtrans checkout" : "Start QRIS payment"}

                </Button>

              )}

          </div>

        </div>

        {latestRejection && canSubmitTransfer && !pendingManualProof && (
          <div role="status" className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
            <p className="font-medium text-destructive">Previous transfer proof was rejected.</p>
            <p className="mt-1 text-muted-foreground">Finance: {latestRejection.rejectionReason || "Please contact Finance for details."} Upload corrected evidence to submit it again.</p>
          </div>
        )}

        <Separator className="my-6" />

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >

          <div>

            <div className="flex items-center gap-2">

              <FileText className="h-4 w-4" />

              <span className="text-sm text-muted-foreground">
                Invoice ID
              </span>

            </div>

            <p className="mt-2 font-medium break-all">
              {invoice.id}
            </p>

          </div>

          <div>

            <div className="flex items-center gap-2">

              <Calendar className="h-4 w-4" />

              <span className="text-sm text-muted-foreground">
                Issued Date
              </span>

            </div>

            <p className="mt-2 font-medium">
              {formatDate(
                invoice.issuedAt,
              )}
            </p>

          </div>

          <div>

            <div className="flex items-center gap-2">

              <CreditCard className="h-4 w-4" />

              <span className="text-sm text-muted-foreground">
                Payment Type
              </span>

            </div>

            <p className="mt-2 font-medium">
              {invoice.paymentType}
            </p>

          </div>

          <div>

            <div className="flex items-center gap-2">

              <Landmark className="h-4 w-4" />

              <span className="text-sm text-muted-foreground">
                Payment Method
              </span>

            </div>

            <p className="mt-2 font-medium">
              {invoice.paymentMethod}
            </p>

          </div>

        </div>

      </CardContent>

      {canSubmitTransfer && <UploadPaymentDialog invoice={invoice} open={uploadOpen} onOpenChange={setUploadOpen} />}

    </Card>

  );

}

export default InvoiceHeaderCard;
