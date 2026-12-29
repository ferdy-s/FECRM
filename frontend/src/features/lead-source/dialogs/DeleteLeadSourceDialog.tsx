"use client";

import { useState } from "react";
import { useDeleteLeadSource } from "@/hooks/use-lead-source";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";
import type { LeadSource } from "@/types/lead-source";

interface DeleteLeadSourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadSource: LeadSource | null;
}

export function DeleteLeadSourceDialog({ open, onOpenChange, leadSource }: DeleteLeadSourceDialogProps) {
  const mutation = useDeleteLeadSource();
  const [failed, setFailed] = useState(false);

  async function handleDelete() {
    if (!leadSource) return false;
    setFailed(false);
    try {
      await mutation.mutateAsync(leadSource.id);
      return true;
    } catch {
      setFailed(true);
      return false;
    }
  }

  return (
    <ConfirmationAlertDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete this lead source?"
      description={failed
        ? `Could not delete ${leadSource?.name ?? "this lead source"}. Review linked records or try again.`
        : `Delete ${leadSource?.name ?? "this lead source"}? This action cannot be undone.`}
      confirmLabel="Delete lead source"
      destructive
      pending={mutation.isPending}
      onConfirm={handleDelete}
    />
  );
}
