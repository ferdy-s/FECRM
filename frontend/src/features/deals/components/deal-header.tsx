"use client";

import { useState } from "react";

import {
  Calendar,
  Building2,
  User,
  UserCog,
} from "lucide-react";

import {
  Wallet,
} from "lucide-react";

import type {
  Deal,
} from "@/types/deal";

import { Card, CardContent } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  toast,
} from "sonner";

import {
  useUpdateDealStatus,
} from "@/hooks/use-update-deal-status";

import type {
  DealStatus,
} from "@/types/deal";

import {
  AttachProductDialog,
} from "./attach-product-dialog";

import {
  AttachServiceDialog,
} from "./attach-service-dialog";

import {
  Button,
} from "@/components/ui/button";

import {
  CollectionStatusBadge,
} from "./collection-status-badge";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";

interface Props {
  deal: Deal;
}

function formatDate(
  value: string,
) {
  return new Date(value).toLocaleDateString(
    "id-ID",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    },
  );
}

export function DealHeader({
  deal,
}: Props) {
  const [pendingStatus, setPendingStatus] = useState<DealStatus | null>(null);

  const isDealLocked =
  deal.status === "WON" ||
  deal.status === "LOST";

    const updateStatusMutation =
  useUpdateDealStatus();

  const hasItems =
  (deal.items?.length ?? 0) > 0;

const canMoveToWon =
  hasItems &&
  deal.status === "NEGOTIATION";

const canMoveToNegotiation =
  deal.status === "OPEN";

const canMoveToLost =
  deal.status === "OPEN" ||
  deal.status === "NEGOTIATION";

  function changeStatus(
  status: DealStatus,
) {

  if (
    status === deal.status
  ) {
    return;
  }

  setPendingStatus(status);
}

  function confirmStatusChange() {
    if (!pendingStatus) return;
    updateStatusMutation.mutate(

    {

      dealId: deal.id,

      status: pendingStatus,

    },

    {

      onSuccess() {

        toast.success(
          "Deal status updated",
        );
        setPendingStatus(null);

      },

      onError(error: Error) {

        toast.error(
          error.message,
        );

      },

    },

    );
  }

  return (


      <>
      <Card className="min-w-0 overflow-hidden">
      <CardContent
        className="
          p-4
          sm:p-6
        "
      >

        <div
          className="
            flex
            flex-col
            gap-6
            xl:flex-row
            xl:items-start
            xl:justify-between
          "
        >

          {/* LEFT */}

          <div
            className="
              space-y-5
            "
          >

            <div>

              <h1
                className="
                  text-3xl
                  font-bold
                "
              >
                {deal.lead?.company}
              </h1>

              <p
                className="
                  mt-1
                  text-muted-foreground
                "
              >
                Deal Detail
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div
  className="
    flex
    flex-wrap
    items-center
    gap-3
  "
>

  {isDealLocked ? (

    <>
      <Button
        variant="outline"
        onClick={() =>
          toast.info(
            "This deal has been finalized. Products can no longer be attached."
          )
        }
      >
        + Attach Product
      </Button>

      <Button
        variant="outline"
        onClick={() =>
          toast.info(
            "This deal has been finalized. Services can no longer be attached."
          )
        }
      >
        + Attach Service
      </Button>
    </>

  ) : (

    <>
      <AttachProductDialog
        dealId={deal.id}
      />

      <AttachServiceDialog
        dealId={deal.id}
      />
    </>

  )}

</div>

        </div>

        <div
          className="
            mt-8
            grid
            gap-5
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >

          <InfoItem
            icon={
              <Building2
                className="h-5 w-5"
              />
            }
            title="Company"
            value={
              deal.lead?.company ??
              "-"
            }
          />

          <InfoItem
            icon={
              <User
                className="h-5 w-5"
              />
            }
            title="PIC Name"
            value={
              deal.lead?.name ??
              "-"
            }
          />

          <InfoItem
            icon={
              <UserCog
                className="h-5 w-5"
              />
            }
            title="Assigned Sales"
            value={
              deal.assignee?.name ??
              "-"
            }
          />

      

          <InfoItem
            icon={
              <Calendar
                className="h-5 w-5"
              />
            }
            title="Created"
            value={formatDate(
              deal.createdAt,
            )}
          />

             <InfoItem
  icon={
    <Wallet
      className="h-5 w-5"
    />
  }
  title="Collection Status"
  value={
    <div className="pt-1">
      <CollectionStatusBadge
        status={deal.collectionStatus}
      />
    </div>
  }
/>

         <InfoItem
  icon={
    <User className="h-5 w-5" />
  }
  title="Deal Status"
  value={
   <Select
  value={deal.status}
  onValueChange={(value) =>
    changeStatus(value as DealStatus)
  }
  disabled={
    updateStatusMutation.isPending ||
    deal.status === "WON" ||
    deal.status === "LOST"
  }
>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>

    <SelectContent>

<SelectItem
value="OPEN"
disabled
>

OPEN

</SelectItem>

<SelectItem
value="NEGOTIATION"
disabled={!canMoveToNegotiation}
>

NEGOTIATION

</SelectItem>

<SelectItem
value="WON"
disabled={!canMoveToWon}
>

WON

</SelectItem>

<SelectItem
value="LOST"
disabled={!canMoveToLost}
>

LOST

</SelectItem>

</SelectContent>
    </Select>
  }
/>

          <InfoItem
            icon={
              <User
                className="h-5 w-5"
              />
            }
            title="Email"
            value={
              deal.lead?.email ??
              "-"
            }
          />

          <InfoItem
            icon={
              <User
                className="h-5 w-5"
              />
            }
            title="Phone"
            value={
              deal.lead?.phone ??
              "-"
            }
          />

        </div>

      </CardContent>
      </Card>
      <ConfirmationAlertDialog
        open={pendingStatus !== null}
        onOpenChange={(open) => { if (!open) setPendingStatus(null); }}
        title={`Change deal status to ${pendingStatus ?? ""}?`}
        description={pendingStatus === "WON"
          ? "This marks the deal as won and makes it eligible for invoicing. Confirm the deal value and items are final."
          : pendingStatus === "LOST"
            ? "This closes the deal as lost and stops its active sales workflow."
            : `Move this deal to ${pendingStatus ?? "the selected stage"} and update its pipeline stage.`}
        confirmLabel="Update deal status"
        pending={updateStatusMutation.isPending}
        onConfirm={confirmStatusChange}
      />
      </>

  );

}

interface InfoItemProps {

  icon: React.ReactNode;

  title: string;

  value: React.ReactNode;

}

function InfoItem({

  icon,

  title,

  value,

}: InfoItemProps) {
  

  return (

    <div
      className="
        rounded-xl
        border
        p-4
      "
    >

      <div
        className="
          mb-3
          text-primary
        "
      >
        {icon}
      </div>

      <p
        className="
          text-xs
          uppercase
          tracking-wide
          text-muted-foreground
        "
      >
        {title}
      </p>

      <div
          className="mt-1 break-words font-semibold"
      >
        {value}
      </div>

    </div>

  );

}
