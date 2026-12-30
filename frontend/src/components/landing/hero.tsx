
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const revenueMonthly = [42, 57, 49, 70, 61, 82, 73, 91, 68, 78, 96, 84];
const revenueQuarterly = [38, 52, 45, 68, 58, 76, 65, 88, 72, 94, 81, 100];
const collectionMonthly = [32, 40, 36, 52, 48, 60, 54, 69, 64, 76, 82, 92];
const collectionQuarterly = [35, 48, 42, 61, 55, 70, 66, 78, 84, 89, 86, 96];

const activities = [
  "Lead berhasil dikonversi menjadi deal",
  "Pembayaran invoice berhasil diverifikasi",
  "Status collection diperbarui",
];

const highlights = [
  { icon: Users, title: "Customer", detail: "Management" },
  { icon: BarChart3, title: "Analytics", detail: "Reporting" },
  { icon: ShieldCheck, title: "Access", detail: "Role-based" },
  { icon: CircleDollarSign, title: "Finance", detail: "Operations" },
];

type Metric = "revenue" | "collection";
type Period = "monthly" | "quarterly";

export function Hero() {
  const [activeMetric, setActiveMetric] = useState<Metric>("revenue");
  const [period, setPeriod] = useState<Period>("monthly");

  const chartData =
    activeMetric === "revenue"
      ? period === "monthly"
        ? revenueMonthly
        : revenueQuarterly
      : period === "monthly"
        ? collectionMonthly
        : collectionQuarterly;

  return (
    <section className="relative flex min-h-svh w-full items-center bg-white">
      <div
        className="
          mx-auto grid w-full max-w-[1720px]
          grid-cols-1 items-center
          gap-10 px-5 py-16
          sm:px-8
          lg:min-h-svh lg:grid-cols-[0.95fr_1.05fr]
          lg:gap-10 lg:px-12 lg:py-20
          xl:gap-14 xl:px-16
          2xl:gap-16 2xl:px-20
        "
      >
        {/* LEFT: HERO CONTENT */}
        <div className="flex min-w-0 flex-col justify-center">
          <Badge
            className="
              mb-5 w-fit gap-2 rounded-md
              border border-[#DDD2EF] bg-[#F3EFFA]
              px-3 py-1.5 text-xs font-semibold
              text-[#4C1D95] hover:bg-[#F3EFFA]
            "
          >
            <ShieldCheck className="size-4" />
            Enterprise CRM Platform
          </Badge>

          <h1
            className="
              max-w-[760px]
              text-[clamp(2.7rem,4.2vw,4.6rem)]
              font-semibold leading-[1.06]
              tracking-[-0.06em] text-neutral-950
            "
          >
            Manage sales, finance, and business operations{" "}
            <span className="text-[#4C1D95]">
              in one platform.
            </span>
          </h1>

          <p
            className="
              mt-5 max-w-[620px]
              text-sm leading-7 text-neutral-600
              sm:text-base sm:leading-5
            "
          >
            FECRM membantu perusahaan mengelola lead, customer, deal, invoice,
            payment, collection, dan pelaporan bisnis melalui alur kerja yang
            terintegrasi.
          </p>

          {/* ACTIONS */}
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
            <Button
              asChild
              size="lg"
              className="
                h-12 bg-[#241044] px-7
                text-sm font-semibold text-white
                hover:bg-[#3B176B]
              "
            >
              <Link href="/login">
                Login to FECRM
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="
                h-12 border-neutral-300 px-7
                text-sm font-semibold text-neutral-800
                hover:border-[#9B83C2]
                hover:bg-[#F7F4FB]
                hover:text-[#4C1D95]
              "
            >
              <Link href="#about">Explore platform</Link>
            </Button>
          </div>

          {/* PLATFORM HIGHLIGHTS */}
          <div
            className="
              mt-8 grid grid-cols-2 gap-x-4 gap-y-4
              border-t border-neutral-200 pt-6
              sm:grid-cols-4 sm:gap-4
            "
          >
            {highlights.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="flex min-w-0 items-start gap-2"
              >
                <Icon className="mt-0.5 size-4 shrink-0 text-[#5B3A8A] sm:size-5" />

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-neutral-900 sm:text-sm">
                    {title}
                  </p>

                  <p className="mt-1 text-[10px] text-neutral-500 sm:text-xs">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: DASHBOARD PREVIEW */}
        <div className="flex min-w-0 w-full items-center">
          <Card
            className="
              w-full overflow-hidden rounded-2xl
              border border-neutral-200
              bg-white shadow-none
            "
          >
            {/* HEADER */}
            <div
              className="
                flex items-center justify-between gap-3
                border-b border-neutral-200
                px-4 py-4 sm:px-5 sm:py-5
              "
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <p className="text-[10px] font-semibold tracking-wide text-neutral-500 sm:text-xs">
                    FECRM WORKSPACE
                  </p>
                </div>

                <h2 className="mt-1.5 text-base font-semibold tracking-tight text-neutral-950 sm:text-lg">
                  Executive overview
                </h2>

                <p className="mt-0.5 text-[10px] text-neutral-500 sm:text-xs">
                  Business performance at a glance
                </p>
              </div>

              <Badge
                variant="outline"
                className="
                  shrink-0 rounded-md border-[#D8CBEA]
                  bg-[#F7F4FB] px-2 py-1
                  text-[9px] font-semibold tracking-wide
                  text-[#4C1D95] sm:px-3 sm:text-[10px]
                "
              >
                DASHBOARD PREVIEW
              </Badge>
            </div>

            <CardContent className="space-y-4 p-3.5 sm:space-y-4 sm:p-5 lg:p-5">
              {/* KPI SECTION */}
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 sm:text-xs">
                    Key performance indicators
                  </p>

                  <span className="text-[9px] text-neutral-400 sm:text-[10px]">
                    Illustrative data
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {/* REVENUE */}
                  <button
                    type="button"
                    onClick={() => setActiveMetric("revenue")}
                    aria-pressed={activeMetric === "revenue"}
                    className={`
                      min-w-0 rounded-xl border p-3 text-left
                      transition-colors duration-150 sm:p-4
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-[#8B6DB5] focus-visible:ring-offset-2
                      ${
                        activeMetric === "revenue"
                          ? "border-[#BBA9D5] bg-[#F8F5FC]"
                          : "border-neutral-200 bg-white hover:bg-neutral-50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-neutral-500 sm:text-xs">
                        Revenue
                      </span>

                      <span className="flex size-6 items-center justify-center rounded-md bg-[#EEE8F6] text-[#4C1D95]">
                        <Wallet className="size-3" />
                      </span>
                    </div>

                    <p className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                      Rp8,2 M
                    </p>

                    <p className="mt-1 text-[10px] text-neutral-500">
                      Financial overview
                    </p>

                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-neutral-200">
                      <div className="h-full w-[78%] rounded-full bg-[#6B4A9B]" />
                    </div>
                  </button>

                  {/* COLLECTION */}
                  <button
                    type="button"
                    onClick={() => setActiveMetric("collection")}
                    aria-pressed={activeMetric === "collection"}
                    className={`
                      min-w-0 rounded-xl border p-3 text-left
                      transition-colors duration-150 sm:p-4
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-[#8B6DB5] focus-visible:ring-offset-2
                      ${
                        activeMetric === "collection"
                          ? "border-[#BBA9D5] bg-[#F8F5FC]"
                          : "border-neutral-200 bg-white hover:bg-neutral-50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-neutral-500 sm:text-xs">
                        Collection
                      </span>

                      <span className="flex size-6 items-center justify-center rounded-md bg-[#EEE8F6] text-[#4C1D95]">
                        <CircleDollarSign className="size-3" />
                      </span>
                    </div>

                    <p className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                      92%
                    </p>

                    <p className="mt-1 text-[10px] text-neutral-500">
                      Collection progress
                    </p>

                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-neutral-200">
                      <div className="h-full w-[92%] rounded-full bg-[#6B4A9B]" />
                    </div>
                  </button>
                </div>
              </div>

              {/* BUSINESS PERFORMANCE */}
              <div className="rounded-xl border border-neutral-200 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-neutral-900 sm:text-sm">
                      Business performance
                    </p>

                    <p className="mt-0.5 text-[10px] text-neutral-500 sm:text-xs">
                      {activeMetric === "revenue"
                        ? "Revenue performance overview"
                        : "Collection performance overview"}
                    </p>
                  </div>

                  {/* PERIOD SELECTOR */}
                  <div className="flex items-center gap-0.5 rounded-lg border border-neutral-200 bg-neutral-50 p-0.5">
                    <button
                      type="button"
                      onClick={() => setPeriod("monthly")}
                      aria-pressed={period === "monthly"}
                      className={`
                        rounded-md px-2 py-1.5 text-[9px] font-medium
                        transition-colors
                        ${
                          period === "monthly"
                            ? "bg-white text-[#4C1D95] ring-1 ring-neutral-200"
                            : "text-neutral-500 hover:text-neutral-900"
                        }
                      `}
                    >
                      Monthly
                    </button>

                    <button
                      type="button"
                      onClick={() => setPeriod("quarterly")}
                      aria-pressed={period === "quarterly"}
                      className={`
                        rounded-md px-2 py-1.5 text-[9px] font-medium
                        transition-colors
                        ${
                          period === "quarterly"
                            ? "bg-white text-[#4C1D95] ring-1 ring-neutral-200"
                            : "text-neutral-500 hover:text-neutral-900"
                        }
                      `}
                    >
                      Quarterly
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                      {activeMetric === "revenue" ? "Rp8,2 M" : "92%"}
                    </p>

                    <p className="mt-0.5 text-[10px] text-neutral-500">
                      {period === "monthly"
                        ? "Monthly overview"
                        : "Quarterly overview"}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] text-neutral-500">
                    <span className="size-1.5 rounded-full bg-[#6B4A9B]" />
                    Performance
                  </div>
                </div>

                {/* CSS BAR CHART */}
                <div
                  className="mt-4 flex h-24 items-end gap-1.5 sm:h-28 sm:gap-2"
                  role="img"
                  aria-label={`${activeMetric} performance chart, ${period} illustrative data`}
                >
                  {chartData.map((height, index) => (
                    <div
                      key={`${activeMetric}-${period}-${index}`}
                      className="flex h-full min-w-0 flex-1 items-end"
                    >
                      <div
                        className={`
                          w-full rounded-t-[3px]
                          ${
                            index === chartData.length - 1
                              ? "bg-[#4C1D95]"
                              : "bg-[#C9C0D6]"
                          }
                        `}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex justify-between text-[9px] text-neutral-400">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Dec</span>
                </div>
              </div>

              {/* RECENT ACTIVITIES */}
              <div className="rounded-xl border border-neutral-200 p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-neutral-900 sm:text-sm">
                      Recent activities
                    </p>

                    <p className="mt-0.5 text-[10px] text-neutral-500 sm:text-xs">
                      Latest workspace updates
                    </p>
                  </div>

                  <Badge
                    variant="outline"
                    className="
                      rounded-md border-neutral-200
                      bg-neutral-50 px-2 py-0.5
                      text-[9px] font-medium text-neutral-500
                    "
                  >
                    {activities.length} Updates
                  </Badge>
                </div>

                <ul className="space-y-2">
                  {activities.map((item) => (
                    <li
                      key={item}
                      className="
                        flex items-start gap-2.5
                        text-[11px] leading-5 text-neutral-600
                        sm:text-xs
                      "
                    >
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#F1ECF7]">
                        <CheckCircle2 className="size-2.5 text-[#6B4A9B]" />
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
