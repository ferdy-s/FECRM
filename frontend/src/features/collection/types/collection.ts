export type CollectionStatus =
  | "UNPAID"
  | "PARTIAL"
  | "OVERDUE";

export type CollectionPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export interface Collection {
  invoiceId: string;
  invoiceNumber: string;

   invoiceKind:
    | "MASTER"
    | "TERMIN";

paymentType:
    | "FULL"
    | "TERMIN";

paidAmount: number;

  company: string;
  customer: string;

  dueDate: string | null;

  status: CollectionStatus;

  amount: number;
  remainingAmount: number;

  daysOverdue: number;

  priority: CollectionPriority;
}

export interface CollectionResponse {
  success: boolean;
  data: Collection[];
}
