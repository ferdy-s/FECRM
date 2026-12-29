"use client";

import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";
import { useDeleteUser } from "@/hooks/use-delete-user";
import type { User } from "@/types/user";

interface DeleteUserDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteUserDialog({ user, open, onOpenChange }: DeleteUserDialogProps) {
  const mutation = useDeleteUser();

  return (
    <ConfirmationAlertDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Deactivate ${user.name}?`}
      description={`${user.email} (${user.role}) will be soft deleted and cannot sign in. The account can be reactivated later from user management.`}
      confirmLabel="Deactivate user"
      destructive
      pending={mutation.isPending}
      onConfirm={() => mutation.mutateAsync(user.id).then(() => onOpenChange(false))}
    />
  );
}
