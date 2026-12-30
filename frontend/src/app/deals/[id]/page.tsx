"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";

import {
  DashboardLayout,
} from "@/components/layout/dashboard-layout";

import {
  DealCommercialSummary,
} from "@/features/deals/components/deal-commercial-summary";

import {
  useDeal,
} from "@/hooks/use-deal";

import {
  DealHeader,
} from "@/features/deals/components/deal-header";

import {
  TransactionItemTable,
} from "@/features/deals/components/transaction-item-table";

import {
  InvoiceSummaryCard,
} from "@/features/deals/components/invoice-summary-card";

import {
  DealCommercialNegotiationCard,
} from "@/features/deals/components/deal-commercial-negotiation-card";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Skeleton,
} from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

import {
  AlertCircle,
} from "lucide-react";

export default function DealDetailPage() {

  const params =
    useParams();

  const dealId =
    params.id as string;

  const {

    data: deal,

    isLoading,

    isError,
    error,

  } = useDeal(
    dealId,
  );

  if (isLoading) {

    return (

      <DashboardLayout>

        <div className="space-y-6">

          <Skeleton className="h-36 w-full rounded-xl" />

          <Skeleton className="h-40 w-full rounded-xl" />

          <Skeleton className="h-[380px] w-full rounded-xl" />

          <Skeleton className="h-60 w-full rounded-xl" />

        </div>

      </DashboardLayout>

    );

  }

  if (isError || !deal) {

    return (

      <DashboardLayout>

        <Card>

          <CardContent
            className="
              flex
              h-52
              flex-col
              items-center
              justify-center
              gap-4
            "
          >

            <AlertCircle
              className="
                h-10
                w-10
                text-destructive
              "
            />

            <div
              className="
                text-center
              "
            >

              <h2
                className="
                  text-lg
                  font-semibold
                "
              >
                {axios.isAxiosError(error) && error.response?.status === 404 ? "Deal not found" : "Could not load deal"}
              </h2>

              <p
                className="
                  text-sm
                  text-muted-foreground
                "
              >
                {axios.isAxiosError(error) && error.response?.status === 404
                  ? "This deal may have been removed or is not assigned to your account."
                  : "The deal detail could not be loaded. Please try again."}
              </p>

            </div>

            <Button asChild variant="outline">
              <Link href="/deals">Back to deals</Link>
            </Button>

          </CardContent>

        </Card>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <div
        className="min-w-0 space-y-4 sm:space-y-6"
      >

        {/* HEADER */}

        <DealHeader
          deal={deal}
        />

        {/* KPI */}

        {/* <DealSummaryCard
          deal={deal}
        /> */}

        <DealCommercialSummary
  deal={deal}
/>

{deal.status !== "WON" &&
 deal.status !== "LOST" && (
  <DealCommercialNegotiationCard
    deal={deal}
  />
)}


        {/* MAIN */}

        <div
          className="
            grid
            min-w-0
            gap-4
            sm:gap-6
            xl:grid-cols-3
          "
        >

          {/* LEFT */}

          <div
            className="
              min-w-0
              space-y-4
              sm:space-y-6
              xl:col-span-2
            "
          >

            <TransactionItemTable
              deal={deal}
            />

          </div>

          {/* RIGHT */}

          <div
            className="
              min-w-0
              space-y-4
              sm:space-y-6
            "
          >

            <InvoiceSummaryCard
              deal={deal}
            />

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

}
