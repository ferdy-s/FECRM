"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";

import { useRole } from "@/hooks/use-role";

import { useLeadDetail }
from "@/hooks/use-lead-detail";

import {
  DashboardLayout,
} from "@/components/layout/dashboard-layout";

import {
  LeadDetailHeader,
} from "@/features/leads/components/lead-detail-header";

import {
  LeadInformation,
} from "@/features/leads/components/lead-information";

import {
  LeadTimeline,
} from "@/features/leads/components/lead-timeline";

import {
  LeadNotes,
} from "@/features/leads/components/lead-notes";

import {
  LeadAssignmentCard,
} from "@/features/leads/components/lead-assignment-card";

import {
  LeadConvertCard,
} from "@/features/leads/components/lead-convert-card";

export default function LeadDetailPage() {

  const params =
    useParams();

  const role =
    useRole();

  const leadId =
    params.id as string;

  const {
    data,
    isLoading,
    error,
  } = useLeadDetail(
    leadId
  );

  if (!role) {
    return null;
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-4" aria-label="Loading lead details">
          <Skeleton className="h-40 w-full rounded-xl" />
          <div className="grid gap-4 xl:grid-cols-2">
            <Skeleton className="h-72 w-full rounded-xl" />
            <Skeleton className="h-72 w-full rounded-xl" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Lead details unavailable</AlertTitle>
          <AlertDescription>We could not load this lead. Refresh the page or return to the lead list and try again.</AlertDescription>
        </Alert>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="min-w-0 space-y-4 sm:space-y-6">
        
        <Card className="min-w-0 overflow-hidden">
          <LeadDetailHeader role={role} lead={data} />
        </Card>

        <div
          className="
            grid
            min-w-0
            items-start
            gap-4
            sm:gap-6
            xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.9fr)]
          "
        >
          <div className="min-w-0">
            <LeadTimeline
              leadId={data.id}
            />
          </div>

          <div className="min-w-0 space-y-4 sm:space-y-6">

            <LeadAssignmentCard lead={data} />

            <LeadInformation
              lead={data}
            />

      <LeadConvertCard
  role={role}
  leadId={data.id}
  isConverted={
    data.deals.length > 0
  }
/>

          </div>

        </div>

        <LeadNotes leadId={data.id} />

      </div>

    </DashboardLayout>
  );
}
