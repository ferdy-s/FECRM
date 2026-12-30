
import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  CircleDollarSign,
  FileText,
  Handshake,
  MessagesSquare,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const modules = [
  {
    icon: Users,
    number: "01",
    title: "Customer Relationship Management",
    subtitle: "Lead and customer management",
    description:
      "Kelola data prospek dan pelanggan melalui sistem customer relationship management yang terpusat. Pantau informasi perusahaan, riwayat interaksi, sumber lead, serta perkembangan hubungan pelanggan untuk membantu tim sales menjalankan proses tindak lanjut secara lebih terstruktur.",
    keywords: [
      "Lead management",
      "Customer database",
      "Customer tracking",
    ],
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "Sales and Commercial Operations",
    subtitle: "Pipeline and deal management",
    description:
      "Pantau proses penjualan perusahaan mulai dari pengelolaan peluang bisnis, negosiasi, hingga konversi menjadi deal. Sistem sales pipeline management membantu tim memahami perkembangan transaksi, memantau aktivitas komersial, dan menjaga setiap peluang penjualan tetap terdokumentasi.",
    keywords: [
      "Sales pipeline",
      "Deal management",
      "Negotiation tracking",
    ],
  },
  {
    icon: CircleDollarSign,
    number: "03",
    title: "Financial and Billing Management",
    subtitle: "Invoice and payment monitoring",
    description:
      "Kelola proses penagihan dan administrasi keuangan melalui pengelolaan invoice, pencatatan pembayaran, serta pemantauan saldo piutang. Integrasi informasi billing dan payment membantu perusahaan mengetahui status tagihan, pembayaran yang diterima, serta outstanding invoice secara lebih transparan.",
    keywords: [
      "Invoice management",
      "Payment tracking",
      "Accounts receivable",
    ],
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Business Intelligence and Reporting",
    subtitle: "Operational and financial analytics",
    description:
      "Dapatkan gambaran performa operasional dan keuangan melalui ringkasan data bisnis yang terstruktur. Pantau perkembangan sales, nilai transaksi, penerimaan pembayaran, dan kinerja collection untuk mendukung evaluasi operasional serta pengambilan keputusan berbasis data.",
    keywords: [
      "Business analytics",
      "Financial reporting",
      "Performance monitoring",
    ],
  },
];

const capabilities = [
  {
    icon: MessagesSquare,
    title: "Customer interaction",
    description:
      "Dokumentasi komunikasi dan aktivitas pelanggan dalam satu alur kerja.",
  },
  {
    icon: Handshake,
    title: "Commercial workflow",
    description:
      "Pengelolaan negosiasi, peluang bisnis, dan proses penjualan.",
  },
  {
    icon: FileText,
    title: "Billing operations",
    description:
      "Pemantauan invoice, pembayaran, dan kewajiban pelanggan.",
  },
  {
    icon: Activity,
    title: "Collection monitoring",
    description:
      "Pemantauan outstanding, jatuh tempo, dan performa penagihan.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        scroll-mt-20 w-full
        border-t border-neutral-200
        bg-[#F5F5F6]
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
            grid grid-cols-1 items-end
            gap-6 lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-12
          "
        >
          <div className="max-w-3xl">
            <Badge
              className="
                rounded-md border border-[#DDD2EF]
                bg-[#EEE8F6] px-3 py-1
                text-[11px] font-semibold
                text-[#4C1D95]
                hover:bg-[#EEE8F6]
              "
            >
              Platform overview
            </Badge>

            <h2
              id="about-heading"
              className="
                mt-4 text-3xl font-semibold
                leading-tight tracking-[-0.045em]
                text-neutral-950
                sm:text-4xl lg:text-[42px]
              "
            >
              One connected workspace for your business.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
              FECRM (Future Enterprise CRM) merupakan platform enterprise
              customer relationship management untuk membantu perusahaan
              mengelola hubungan pelanggan, aktivitas penjualan, transaksi
              komersial, dan operasional keuangan dalam satu lingkungan kerja
              yang terintegrasi.
            </p>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-sm leading-7 text-neutral-600 sm:text-base">
              Melalui sistem CRM dan financial management yang saling
              terhubung, perusahaan dapat mengurangi fragmentasi informasi,
              meningkatkan visibilitas proses bisnis, serta memantau
              perjalanan transaksi dari pengelolaan lead hingga penerimaan
              pembayaran pelanggan.
            </p>
          </div>
        </div>

        {/* CORE MODULES */}
        <div className="mt-12 sm:mt-14">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B3A8A]">
                Core platform modules
              </p>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                Integrated business management modules
              </h3>
            </div>

            <p className="max-w-md text-xs leading-5 text-neutral-500 sm:text-right">
              Empat area utama untuk mendukung pengelolaan proses customer,
              commercial, finance, dan business intelligence.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <Card
                  key={module.number}
                  className="
                    h-full rounded-xl
                    border border-neutral-200
                    bg-white shadow-none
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
                        {module.number}
                      </span>
                    </div>

                    <div className="mt-5">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B4A9B]">
                        {module.subtitle}
                      </p>

                      <h4 className="mt-2 text-base font-semibold leading-6 text-neutral-950">
                        {module.title}
                      </h4>

                      <p className="mt-3 text-xs leading-6 text-neutral-600 sm:text-[13px]">
                        {module.description}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {module.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="
                            rounded-md border
                            border-neutral-200
                            bg-neutral-50 px-2 py-1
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

        {/* CONNECTED WORKFLOW */}
        <div className="mt-14 border-t border-neutral-200 pt-10 sm:mt-16 sm:pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <div>
              <Badge
                variant="outline"
                className="
                  border-[#DDD2EF] bg-[#EEE8F6]
                  text-[11px] font-medium text-[#4C1D95]
                "
              >
                Connected workflow
              </Badge>

              <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-3xl">
                From customer acquisition to financial collection.
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                Hubungkan tahapan bisnis dalam satu rangkaian proses yang
                terdokumentasi. Informasi customer, deal, invoice, dan
                pembayaran dapat menjadi dasar pemantauan operasional
                perusahaan secara menyeluruh.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="
                    flex gap-3 rounded-xl
                    border border-neutral-200
                    bg-white p-4
                  "
                >
                  <span
                    className="
                      flex size-9 shrink-0
                      items-center justify-center
                      rounded-lg bg-[#EEE8F6]
                      text-[#4C1D95]
                    "
                  >
                    <Icon className="size-4" />
                  </span>

                  <div>
                    <h4 className="text-sm font-semibold text-neutral-900">
                      {title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-neutral-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PLATFORM POSITIONING */}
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
                A unified enterprise CRM platform
              </h3>

              <p className="mt-1 max-w-3xl text-xs leading-5 text-neutral-600">
                FECRM menghubungkan customer management, sales operations,
                billing, payment tracking, dan financial reporting untuk
                mendukung visibilitas proses bisnis perusahaan.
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
