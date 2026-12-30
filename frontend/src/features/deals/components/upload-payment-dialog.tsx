"use client";

import { useEffect, useState } from "react";
import { FileUp, Loader2, ReceiptText } from "lucide-react";
import { toast } from "sonner";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUploadPayment } from "@/hooks/use-upload-payment";
import type { Invoice } from "@/types/invoice";

interface Props { invoice: Invoice; open: boolean; onOpenChange: (open: boolean) => void; }
const supported = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const formatMoney = (value: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

export function UploadPaymentDialog({ invoice, open, onOpenChange }: Props) {
  const [amount, setAmount] = useState(String(Math.floor(Number(invoice.remainingAmount))));
  const [referenceNumber, setReferenceNumber] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const mutation = useUploadPayment();
  const remaining = Math.floor(Number(invoice.remainingAmount));

  useEffect(() => {
    if (!open) { setProofFile(null); setReferenceNumber(""); setAmount(String(remaining)); }
  }, [open, remaining]);

  const amountNumber = Number(amount);
  const validation = !Number.isInteger(amountNumber) || amountNumber <= 0 || amountNumber > remaining
    ? `Enter an amount between Rp 1 and ${formatMoney(remaining)}.`
    : !proofFile ? "Attach the transfer receipt to submit it for Finance review."
    : proofFile.size > 10 * 1024 * 1024 ? "Maximum file size is 10 MB."
    : !supported.includes(proofFile.type) ? "Use JPG, PNG, WebP, or PDF." : "";

  async function submit() {
    if (!proofFile || validation) return;
    try {
      await mutation.mutateAsync({ invoiceId: invoice.id, amount: amountNumber, referenceNumber: referenceNumber.trim() || undefined, proofFile });
      toast.success("Transfer proof submitted. Finance will review it before the invoice is marked paid.");
      onOpenChange(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit transfer proof.");
    }
  }

  return <>
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-1rem)] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Submit transfer proof</DialogTitle>
          <DialogDescription>Finance will verify the bank reference and amount. The invoice balance changes only after approval.</DialogDescription>
        </DialogHeader>
        <div className="space-y-5 py-2">
          <div className="rounded-lg border bg-muted/30 p-4 text-sm">
            <div className="flex justify-between gap-4"><span className="text-muted-foreground">Invoice</span><span className="font-medium">{invoice.invoiceNumber ?? "Draft"}</span></div>
            <div className="mt-2 flex justify-between gap-4"><span className="text-muted-foreground">Remaining balance</span><span className="font-semibold">{formatMoney(remaining)}</span></div>
          </div>
          <div className="grid gap-2"><Label htmlFor="payment-amount">Transfer amount (IDR)</Label><Input id="payment-amount" inputMode="numeric" type="number" min="1" max={remaining} step="1" value={amount} onChange={(event) => setAmount(event.target.value)} /><p className="text-xs text-muted-foreground">Partial payments are allowed. Amount cannot exceed the outstanding balance.</p></div>
          <div className="grid gap-2"><Label htmlFor="payment-reference">Bank reference (optional)</Label><Input id="payment-reference" maxLength={100} value={referenceNumber} onChange={(event) => setReferenceNumber(event.target.value)} placeholder="Transaction reference from bank receipt" /></div>
          <div className="grid gap-2"><Label htmlFor="payment-proof">Transfer receipt</Label><Input id="payment-proof" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(event) => setProofFile(event.target.files?.[0] ?? null)} /><p className="text-xs text-muted-foreground">JPG, PNG, WebP, or PDF. Maximum 10 MB. Evidence is private to Sales assigned to this deal and Finance/Admin.</p></div>
          {proofFile && <div className="flex min-w-0 items-center gap-3 rounded-lg border p-3 text-sm"><ReceiptText className="size-4 shrink-0 text-muted-foreground" /><span className="min-w-0 flex-1 truncate">{proofFile.name}</span><span className="shrink-0 text-muted-foreground">{(proofFile.size / 1024 / 1024).toFixed(1)} MB</span></div>}
          <p aria-live="polite" className="text-sm text-destructive">{validation}</p>
        </div>
        <DialogFooter className="gap-2 sm:gap-2"><Button variant="outline" onClick={() => onOpenChange(false)} disabled={mutation.isPending}>Cancel</Button><Button onClick={() => setConfirmOpen(true)} disabled={!!validation || mutation.isPending}><FileUp className="mr-2 size-4" />Submit proof</Button></DialogFooter>
      </DialogContent>
    </Dialog>
    <ConfirmationAlertDialog open={confirmOpen} onOpenChange={setConfirmOpen} title="Submit this transfer for review?" description={`${formatMoney(amountNumber || 0)} for ${invoice.invoiceNumber ?? "this invoice"} will be sent to Finance. The invoice will remain unpaid until Finance verifies the proof.`} confirmLabel="Submit for review" pending={mutation.isPending} onConfirm={submit} />
  </>;
}

export default UploadPaymentDialog;
