
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  FileCheck2,
  LockKeyhole,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    icon: Workflow,
    number: "01",
    title: "Connected Business Workflow",
    description:
      "Hubungkan proses customer relationship management dengan aktivitas penjualan dan operasional keuangan. FECRM membantu perusahaan mengelola alur kerja dari lead management, customer engagement, negotiation, deal, invoice, payment, hingga business reporting dalam satu sistem yang saling berkaitan.",
    keywords: [
      "Integrated CRM workflow",
      "Business process management",
    ],
  },
  {
    icon: Clock3,
    number: "02",
    title: "Operational Clarity",
    description:
      "Dapatkan visibilitas yang lebih jelas terhadap status pekerjaan, perkembangan transaksi, dan aktivitas operasional. Informasi yang terdokumentasi membantu tim memahami prioritas tindak lanjut serta mengurangi ketergantungan pada pencatatan yang tersebar.",
    keywords: [
      "Operational monitoring",
      "Workflow visibility",
    ],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Role-Based Access Control",
    description:
      "Pengaturan akses berbasis peran membantu membatasi fitur dan informasi sesuai tanggung jawab pengguna. Pendekatan role-based access control mendukung pengelolaan akun, pembagian tanggung jawab, dan pemisahan hak akses dalam lingkungan kerja perusahaan.",
    keywords: [
      "Role-based permissions",
      "User access management",
    ],
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Business Performance Reporting",
    description:
      "Pantau ringkasan performa penjualan, nilai transaksi, penerimaan pembayaran, dan collection melalui informasi bisnis yang terstruktur. Business reporting membantu manajemen mengevaluasi aktivitas operasional dan memahami perkembangan kinerja perusahaan.",
    keywords: [
      "Business performance analytics",
      "Financial reporting",
    ],
  },
  {
    icon: Activity,
    number: "05",
    title: "Customer Activity Visibility",
    description:
      "Dokumentasikan komunikasi, aktivitas pelanggan, dan perkembangan proses komersial dalam konteks yang lebih mudah ditelusuri. Riwayat aktivitas membantu tim memahami interaksi sebelumnya dan menjaga kesinambungan proses customer engagement.",
    keywords: [
      "Customer activity tracking",
      "Interaction history",
    ],
  },
  {
    icon: ArrowLeftRight,
    number: "06",
    title: "Integrated Financial Monitoring",
    description:
      "Hubungkan informasi invoice, payment, outstanding balance, dan collection dengan transaksi terkait. Pemantauan keuangan yang terintegrasi membantu tim mengetahui status tagihan, penerimaan pembayaran, dan kewajiban pelanggan secara lebih terstruktur.",
    keywords: [
      "Invoice and payment tracking",
      "Accounts receivable monitoring",
    ],
  },
];

const stages = [
  {
    number: "01",
    title: "Lead",
    description: "Prospect acquisition",
  },
  {
    number: "02",
    title: "Engagement",
    description: "Customer interaction",
  },
  {
    number: "03",
    title: "Negotiation",
    description: "Commercial discussion",
  },
  {
    number: "04",
    title: "Deal",
    description: "Sales conversion",
  },
  {
    number: "05",
    title: "Invoice",
    description: "Billing process",
  },
  {
    number: "06",
    title: "Payment",
    description: "Payment recording",
  },
  {
    number: "07",
    title: "Collection",
    description: "Receivable monitoring",
  },
  {
    number: "08",
    title: "Reporting",
    description: "Business evaluation",
  },
];

const principles = [
  {
    icon: LockKeyhole,
    title: "Controlled access",
    description:
      "Hak akses pengguna mengikuti pembagian peran dan tanggung jawab.",
  },
  {
    icon: FileCheck2,
    title: "Structured information",
    description:
      "Data transaksi dan aktivitas tersimpan dalam konteks proses bisnis.",
  },
  {
    icon: CheckCircle2,
    title: "Traceable operations",
    description:
      "Perkembangan aktivitas dapat ditelusuri melalui informasi yang tersedia.",
  },
];

export function WhyFECRM() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="
        scroll-mt-20 w-full
        border-t border-neutral-200
        bg-white
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1720px]
          px-5 py-16
          sm:px-8 sm:py-20
          lg:px-12 lg:py-24
          xl:px-16
          2xl:px-20
        "
      >
        {/* SECTION INTRODUCTION */}
        <div
          className="
            grid grid-cols-1 items-end gap-6
            lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-12
          "
        >
          <div className="max-w-3xl">
            <Badge
              className="
                rounded-md border border-[#DDD2EF]
                bg-[#F3EFFA] px-3 py-1
                text-[11px] font-semibold
                text-[#4C1D95]
                hover:bg-[#F3EFFA]
              "
            >
              Why FECRM
            </Badge>

            <h2
              id="why-heading"
              className="
                mt-4 text-3xl font-semibold
                leading-tight tracking-[-0.045em]
                text-neutral-950
                sm:text-4xl lg:text-[42px]
              "
            >
              Visibility and control across the customer lifecycle.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
              Mengelola hubungan pelanggan, aktivitas penjualan, dan
              operasional keuangan membutuhkan informasi yang konsisten.
              FECRM menghadirkan pendekatan enterprise CRM terintegrasi
              untuk membantu perusahaan menghubungkan proses bisnis dan
              meningkatkan visibilitas operasional.
            </p>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-sm leading-7 text-neutral-600 sm:text-base">
              Melalui workflow yang terstruktur, pengaturan akses pengguna,
              dokumentasi aktivitas, serta pemantauan transaksi, perusahaan
              dapat memahami perkembangan proses bisnis dari akuisisi
              pelanggan hingga pengelolaan pembayaran dan pelaporan.
            </p>
          </div>
        </div>

        {/* BUSINESS BENEFITS */}
        <div className="mt-12 sm:mt-14">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B3A8A]">
              Platform advantages
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
              Designed for connected enterprise operations.
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
              Enam pendekatan utama untuk mendukung pengelolaan customer,
              sales, finance, dan informasi bisnis perusahaan.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <Card
                  key={reason.number}
                  className="
                    h-full rounded-xl
                    border border-neutral-200
                    bg-[#FAFAFA] shadow-none
                    transition-colors duration-200
                    hover:border-[#C8B8DD]
                  "
                >
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span
                        className="
                          flex size-11 items-center
                          justify-center rounded-lg
                          bg-[#EEE8F6] text-[#4C1D95]
                        "
                      >
                        <Icon className="size-5" />
                      </span>

                      <span className="text-xs font-semibold tracking-widest text-neutral-400">
                        {reason.number}
                      </span>
                    </div>

                    <h4 className="mt-5 text-base font-semibold leading-6 text-neutral-950">
                      {reason.title}
                    </h4>

                    <p className="mt-3 text-xs leading-6 text-neutral-600 sm:text-[13px]">
                      {reason.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {reason.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="
                            rounded-md border border-neutral-200
                            bg-white px-2 py-1
                            text-[10px] font-medium
                            text-neutral-600
                          "
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* INTEGRATED BUSINESS FLOW */}
        <div
          className="
            mt-14 grid gap-8
            rounded-xl border border-[#D9D0E5]
            bg-[#F2EEF7] p-5
            sm:mt-16 sm:p-7
            lg:grid-cols-[0.8fr_1.2fr]
            lg:items-center lg:gap-12
            lg:p-9
          "
        >
          <div>
            <Badge
              variant="outline"
              className="
                border-[#D9CDE8]
                bg-white text-[11px]
                font-semibold text-[#4C1D95]
              "
            >
              Integrated business flow
            </Badge>

            <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-3xl">
              From first contact to financial reporting.
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-neutral-600">
              Setiap tahapan bisnis memiliki keterkaitan dalam alur
              operasional perusahaan. Dengan informasi yang terdokumentasi,
              tim dapat menelusuri perkembangan customer, transaksi,
              penagihan, dan pembayaran sesuai hak aksesnya.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stages.map((stage) => (
              <div
                key={stage.number}
                className="
                  flex min-w-0 flex-col
                  rounded-lg border border-[#DCD3E7]
                  bg-white p-3 sm:p-4
                "
              >
                <span
                  className="
                    flex size-7 items-center
                    justify-center rounded-md
                    bg-[#EEE8F6]
                    text-[10px] font-bold
                    text-[#4C1D95]
                  "
                >
                  {stage.number}
                </span>

                <p className="mt-3 text-sm font-semibold text-neutral-900">
                  {stage.title}
                </p>

                <p className="mt-1 text-[10px] leading-4 text-neutral-500">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* OPERATIONAL PRINCIPLES */}
        <div className="mt-14 border-t border-neutral-200 pt-10 sm:mt-16 sm:pt-12">
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B3A8A]">
                Operational principles
              </p>

              <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-3xl">
                Consistent information. Controlled operations.
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                Fondasi pengelolaan proses bisnis yang membantu pengguna
                bekerja dengan informasi yang lebih terstruktur,
                pengaturan akses yang jelas, dan aktivitas yang dapat
                ditelusuri.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {principles.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="
                    rounded-xl border border-neutral-200
                    bg-white p-5
                  "
                >
                  <span
                    className="
                      flex size-10 items-center
                      justify-center rounded-lg
                      bg-[#EEE8F6] text-[#4C1D95]
                    "
                  >
                    <Icon className="size-5" />
                  </span>

                  <h4 className="mt-4 text-sm font-semibold text-neutral-950">
                    {title}
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-neutral-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CLOSING POSITIONING */}
        <div
          className="
            mt-12 flex flex-col gap-3
            rounded-xl border border-[#DDD2EF]
            bg-[#F0EBF6] p-5
            sm:flex-row sm:items-center
            sm:justify-between sm:p-6
          "
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#4C1D95]" />

            <div>
              <h3 className="text-sm font-semibold text-neutral-950">
                A connected approach to enterprise CRM management.
              </h3>

              <p className="mt-1 max-w-3xl text-xs leading-5 text-neutral-600">
                Menghubungkan customer lifecycle, commercial operations,
                financial monitoring, dan business reporting dalam
                satu platform Future Enterprise CRM.
              </p>
            </div>
          </div>

          <span className="shrink-0 text-xs font-semibold text-[#4C1D95]">
            Future Enterprise CRM
          </span>
        </div>
      </div>
    </section>
  );
}
