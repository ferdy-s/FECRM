
//////////////////////////////////////////////////////
// IMPORTS
//////////////////////////////////////////////////////

import {
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  CreditCard,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { formatCurrency } from "@/lib/format";

import type { Payment } from "@/types/payment";

//////////////////////////////////////////////////////
// TYPES
//////////////////////////////////////////////////////

interface PaymentSummaryCardsProps {
  payments: Payment[];
}

interface SummaryCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  valueClassName?: string;
  accentClassName: string;
}

//////////////////////////////////////////////////////
// SUMMARY CARD
//////////////////////////////////////////////////////

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  iconClassName,
  valueClassName,
  accentClassName,
}: SummaryCardProps) {
  return (
    <Card
      className={cn(
        "group relative h-full min-w-0 overflow-hidden",
        "border-border/70 bg-card shadow-sm",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-border",
        "hover:shadow-md",
      )}
    >
      {/* Top accent */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[2px]",
          "opacity-0 transition-opacity duration-200",
          "group-hover:opacity-100",
          accentClassName,
        )}
      />

      <CardHeader
        className="
          flex flex-row items-start
          justify-between gap-3
          space-y-0
          px-5 pb-3 pt-5
        "
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <CardTitle
            className="
              text-sm font-semibold
              tracking-tight text-foreground
            "
          >
            {title}
          </CardTitle>

          <p
            className="
              text-xs leading-relaxed
              text-muted-foreground
            "
          >
            {description}
          </p>
        </div>

        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center",
            "rounded-xl border border-transparent",
            "transition-transform duration-200",
            "group-hover:scale-105",
            iconClassName,
          )}
        >
          <Icon
            className="size-[19px]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-1">
        <div
          className={cn(
            "min-w-0 text-2xl font-bold",
            "tracking-tight leading-tight",
            "tabular-nums",
            "sm:text-[26px]",
            "break-words",
            valueClassName ?? "text-foreground",
          )}
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}

//////////////////////////////////////////////////////
// MAIN COMPONENT
//////////////////////////////////////////////////////

export function PaymentSummaryCards({
  payments,
}: PaymentSummaryCardsProps) {

  //////////////////////////////////////////////////////
  // SUMMARY CALCULATION
  //////////////////////////////////////////////////////

  const totalPayments = payments.length;

  const pendingPayments = payments.filter(
    (payment) => payment.status === "PENDING",
  ).length;

  const verifiedPayments = payments.filter(
    (payment) => payment.status === "VERIFIED",
  ).length;

  const rejectedPayments = payments.filter(
    (payment) => payment.status === "REJECTED",
  ).length;

  const totalAmount = payments.reduce(
    (total, payment) => {
      const amount = Number(payment.amount);

      return total + (
        Number.isFinite(amount) ? amount : 0
      );
    },
    0,
  );

  //////////////////////////////////////////////////////
  // SUMMARY ITEMS
  //////////////////////////////////////////////////////

  const items: SummaryCardProps[] = [
    {
      title: "Total Payments",
      value: totalPayments.toLocaleString("id-ID"),
      description: "All recorded payment transactions",
      icon: CreditCard,

      iconClassName:
        "bg-primary/10 text-primary",

      accentClassName:
        "bg-primary",

      valueClassName:
        "text-foreground",
    },

    {
      title: "Pending",
      value: pendingPayments.toLocaleString("id-ID"),
      description: "Awaiting payment verification",
      icon: Clock3,

      iconClassName:
        "bg-amber-500/10 text-amber-600 dark:text-amber-400",

      accentClassName:
        "bg-amber-500",

      valueClassName:
        "text-amber-600 dark:text-amber-400",
    },

    {
      title: "Verified",
      value: verifiedPayments.toLocaleString("id-ID"),
      description: "Successfully verified payments",
      icon: CheckCircle2,

      iconClassName:
        "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",

      accentClassName:
        "bg-emerald-500",

      valueClassName:
        "text-emerald-600 dark:text-emerald-400",
    },

    {
      title: "Rejected",
      value: rejectedPayments.toLocaleString("id-ID"),
      description: "Payments rejected by finance",
      icon: XCircle,

      iconClassName:
        "bg-red-500/10 text-red-600 dark:text-red-400",

      accentClassName:
        "bg-red-500",

      valueClassName:
        "text-red-600 dark:text-red-400",
    },

    {
      title: "Total Amount",
      value: formatCurrency(totalAmount),
      description: "Accumulated payment value",
      icon: CircleDollarSign,

      iconClassName:
        "bg-blue-500/10 text-blue-600 dark:text-blue-400",

      accentClassName:
        "bg-blue-500",

      valueClassName:
        "text-blue-600 dark:text-blue-400",
    },
  ];

  //////////////////////////////////////////////////////
  // RENDER
  //////////////////////////////////////////////////////

  return (
    <section
      aria-label="Payment summary"
      className="w-full min-w-0"
    >
      <div
        className="
          grid w-full min-w-0
          grid-cols-1 gap-4
          sm:grid-cols-2
          lg:grid-cols-3
          2xl:grid-cols-5
        "
      >
        {items.map((item) => (
          <SummaryCard
            key={item.title}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}
