"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { ScrollArea } from "@/components/ui/scroll-area";


import { CreateInvoiceForm } from "./create-invoice-form";

interface CreateInvoiceSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateInvoiceSheet({
  open,
  onOpenChange,
}: CreateInvoiceSheetProps) {
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent
        side="right"
        className="h-dvh w-full max-w-full gap-0 overflow-hidden p-0 sm:w-[min(900px,calc(100vw-2rem))] sm:max-w-none"
      >
        <SheetHeader className="shrink-0 border-b bg-background px-4 py-4 pr-14 sm:px-6 sm:py-5">
          <SheetTitle>
            Create Invoice
          </SheetTitle>

          <SheetDescription>
            Select a won deal, set payment terms, and review the balance before issuing the invoice.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="min-h-0 flex-1">
          <div className="mx-auto w-full max-w-5xl p-4 sm:p-6">
            <CreateInvoiceForm
              onSuccess={() =>
                onOpenChange(false)
              }
            />
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

export default CreateInvoiceSheet;
