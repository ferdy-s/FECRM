"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { invoiceService } from "@/services/invoice.service";
import { queryKeys } from "@/lib/query-keys";

export function useCreateInvoice() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn:
      invoiceService.createInvoice,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["invoices"] }),
        queryClient.invalidateQueries({ queryKey: ["invoiceable-deals"] }),
        queryClient.invalidateQueries({ queryKey: ["deals"] }),
        queryClient.invalidateQueries({ queryKey: ["deal"] }),
        queryClient.invalidateQueries({ queryKey: queryKeys.report.financeKPI }),
        queryClient.invalidateQueries({ queryKey: queryKeys.report.collectionDashboard }),
        queryClient.invalidateQueries({ queryKey: queryKeys.report.collectionReport }),
        queryClient.invalidateQueries({ queryKey: queryKeys.report.aging }),
      ]);
    },
  });
}
