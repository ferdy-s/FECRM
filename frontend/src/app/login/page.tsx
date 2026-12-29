import {
  ArrowUpRight,
  BarChart3,
  Check,
  CreditCard,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LoginForm } from "@/features/auth/components/login-form";

const capabilities = [
  {
    icon: Users,
    label: "Customer management",
    detail: "Leads and relationships",
  },
  {
    icon: CreditCard,
    label: "Finance operations",
    detail: "Invoices and collections",
  },
  {
    icon: BarChart3,
    label: "Business intelligence",
    detail: "Reporting and performance",
  },
];

export default function LoginPage() {
  return (
    <main className="grid h-[100svh] w-full place-items-center overflow-hidden bg-muted/40 p-3 sm:p-5 lg:p-8">
      <div className="grid h-full max-h-[min(800px,calc(100svh-2rem))] min-h-0 w-full max-w-[1440px] overflow-hidden rounded-2xl border bg-background shadow-2xl shadow-foreground/10 sm:rounded-3xl lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative hidden min-h-0 flex-col justify-between overflow-hidden border-r bg-muted/20 p-6 lg:flex xl:p-10 2xl:p-14" aria-labelledby="login-brand-title">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative space-y-10">
            <div className="flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <span className="text-lg font-bold">F</span>
              </div>
              <div>
                <p className="font-semibold tracking-tight">FECRM</p>
                <p className="text-xs text-muted-foreground">Future Enterprise CRM</p>
              </div>
              <Badge variant="outline" className="ml-auto gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-medium">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Workspace access
              </Badge>
            </div>

            <div className="max-w-2xl space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">One workspace. Clear ownership.</p>
              <h1 id="login-brand-title" className="text-4xl font-semibold leading-[1.08] tracking-tight 2xl:text-6xl">
                Move every customer relationship forward.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground 2xl:text-lg">
                Connect your sales pipeline, finance operations, and business reporting in one secure enterprise workspace.
              </p>
            </div>
          </div>

          <div className="relative grid gap-3 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, label, detail }) => (
              <Card key={label} className="border-border/70 bg-background/80 shadow-sm backdrop-blur-sm">
                <CardContent className="space-y-4 p-4 2xl:p-5">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="text-xs leading-5 text-muted-foreground">{detail}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex min-h-0 min-w-0 items-center justify-center overflow-hidden px-5 py-5 sm:px-8 lg:px-10 xl:px-14" aria-labelledby="login-title">
          <div className="w-full max-w-[400px]">
            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <span className="font-bold">F</span>
              </div>
              <div>
                <p className="font-semibold tracking-tight">FECRM</p>
                <p className="text-xs text-muted-foreground">Future Enterprise CRM</p>
              </div>
            </div>

            <div className="mb-7 space-y-2">
              <Badge variant="secondary" className="mb-2 gap-1.5 rounded-full px-3 py-1 font-medium xl:hidden">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Secure workspace
              </Badge>
              <h2 id="login-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Welcome back</h2>
              <p className="text-sm leading-6 text-muted-foreground">Sign in with your FECRM account to continue to your workspace.</p>
            </div>

            <Card className="border-border/80 shadow-lg shadow-foreground/5">
              <CardContent className="p-5 sm:p-7">
                <LoginForm />
                <div className="mt-5 flex items-start gap-2 rounded-lg bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <p>Access is protected by your assigned role and workspace permissions.</p>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
              <span>FECRM enterprise workspace</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </div>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">© 2026 FECRM · Future Enterprise CRM Platform</p>
          </div>
        </section>
      </div>
    </main>
  );
}
