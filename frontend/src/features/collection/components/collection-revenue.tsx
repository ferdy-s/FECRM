"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCollectionDashboard } from "@/hooks/use-report";

interface Props {
  isLoading?: boolean;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function CollectionRevenue({ isLoading = false }: Props) {
  const { data, isLoading: isSummaryLoading, isError } = useCollectionDashboard();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Collection</CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading || isSummaryLoading ? (
          <p className="text-sm text-muted-foreground">Loading finance totals...</p>
        ) : isError || !data ? (
          <p className="text-sm text-destructive">
            Unable to load finance totals. Please retry the page.
          </p>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border p-6">
                <p className="text-sm text-muted-foreground">Total Receivable</p>
                <h3 className="mt-2 text-2xl font-bold">
                  {formatCurrency(data.receivable)}
                </h3>
              </div>

              <div className="rounded-lg border p-6">
                <p className="text-sm text-muted-foreground">Collected</p>
                <h3 className="mt-2 text-2xl font-bold text-green-600">
                  {formatCurrency(data.collected)}
                </h3>
              </div>

              <div className="rounded-lg border p-6">
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <h3 className="mt-2 text-2xl font-bold text-red-600">
                  {formatCurrency(data.outstanding)}
                </h3>
              </div>
            </div>

            <div className="mt-6 rounded-lg border p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Collection Rate
                </span>
                <span className="text-2xl font-bold">
                  {data.collectionRate.toFixed(2)}%
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
