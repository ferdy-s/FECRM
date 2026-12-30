
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative isolate w-full scroll-mt-20 overflow-hidden border-t border-neutral-200 bg-[#241044]"
    >
      {/* Subtle background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.22),transparent_50%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]"
      />

      {/* Same horizontal container as Hero */}
      <div className="mx-auto flex min-h-[460px] w-full max-w-[1600px] items-center px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:min-h-[500px] lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
        <div className="mx-auto w-full max-w-4xl text-center text-white">
          <Badge className="border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white hover:bg-white/10">
            <ShieldCheck className="mr-1.5 size-3.5" />
            Enterprise Ready
          </Badge>

          <h2
            id="cta-heading"
            className="mt-6 text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Ready to Transform
            <br className="hidden sm:block" />
            <span className="text-[#C4B5FD]"> Your Business?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 lg:text-lg">
            Kelola lead, customer relationship, sales pipeline, negosiasi,
            invoice, payment, collection, hingga executive business reporting
            dalam satu platform CRM enterprise yang modern dan terintegrasi.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center sm:mt-10">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-lg bg-white px-7 font-semibold text-[#241044] hover:bg-[#EEE8F6]"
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
              className="h-12 rounded-lg border-white/30 bg-white/10 px-7 font-medium text-white hover:border-white hover:bg-white hover:text-[#241044]"
            >
              <Link href="#about">
                Explore platform
              </Link>
            </Button>
          </div>

          <p className="mt-7 text-xs text-white/50">
            Future Enterprise CRM · Connected Business Operations
          </p>
        </div>
      </div>
    </section>
  );
}
