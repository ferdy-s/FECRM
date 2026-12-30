
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";

const platformLinks = [
  { label: "Overview", href: "#about" },
  { label: "Capabilities", href: "#why" },
  { label: "Contact", href: "#cta" },
  { label: "Login", href: "/login" },
];

const modules = [
  "CRM Management",
  "Sales Operations",
  "Finance Management",
  "Collection Monitoring",
];

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "ferdysalsabilla87@gmail.com",
    href: "mailto:ferdysalsabilla87@gmail.com",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+62 821 3402 7993",
    href: "https://wa.me/6282134027993",
  },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200 bg-white">
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-4 py-12
          sm:px-6 sm:py-14
          md:px-8
          lg:px-10
          xl:px-14
          2xl:px-16
        "
      >
        {/* FOOTER CONTENT */}
        <div
          className="
            grid gap-9
            sm:grid-cols-2
            lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.3fr]
            lg:gap-8
            xl:gap-12
          "
        >
          {/* BRAND */}
          <div>
            <Link
              href="/"
              aria-label="FECRM homepage"
              className="inline-flex items-center gap-3"
            >
              <span
                className="
                  flex size-10 items-center
                  justify-center rounded-lg
                  bg-[#241044] text-sm
                  font-bold text-white
                "
              >
                F
              </span>

              <span>
                <span className="block text-base font-bold tracking-tight text-neutral-950">
                  FECRM
                </span>

                <span className="mt-0.5 block text-[10px] text-neutral-500">
                  Future Enterprise CRM
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-600">
              Future Enterprise CRM merupakan platform untuk menghubungkan
              aktivitas customer, proses komersial, dan pengelolaan keuangan
              perusahaan dalam satu lingkungan kerja terintegrasi.
            </p>

            <a
              href="https://fertechtive.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5 inline-flex items-center gap-1.5
                text-xs font-semibold text-[#4C1D95]
                transition-colors hover:text-[#241044]
              "
            >
              Created by Ferdy Salsabilla
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          {/* PLATFORM */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-950">
              Platform
            </h3>

            <ul className="mt-4 space-y-3">
              {platformLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                      text-sm text-neutral-600
                      transition-colors
                      hover:text-[#4C1D95]
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* MODULES */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-950">
              Modules
            </h3>

            <ul className="mt-4 space-y-3">
              {modules.map((item) => (
                <li
                  key={item}
                  className="text-sm text-neutral-600"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-950">
              Contact
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Have questions about FECRM or the project? Get in touch.
            </p>

            <div className="mt-4 space-y-4">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "WhatsApp" ? "_blank" : undefined}
                  rel={
                    label === "WhatsApp"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="
                    group flex min-w-0 items-start gap-3
                    text-sm text-neutral-600
                    transition-colors hover:text-[#4C1D95]
                  "
                >
                  <span
                    className="
                      flex size-9 shrink-0 items-center
                      justify-center rounded-lg
                      bg-[#F3EFFA] text-[#4C1D95]
                    "
                  >
                    <Icon className="size-4" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[11px] text-neutral-500">
                      {label}
                    </span>

                    <span className="mt-0.5 block break-all text-xs font-medium text-neutral-800 group-hover:text-[#4C1D95]">
                      {value}
                    </span>
                  </span>

                  <ArrowUpRight className="mt-1 size-3.5 shrink-0 text-neutral-400 group-hover:text-[#4C1D95]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div
          className="
            mt-12 flex flex-col gap-3
            border-t border-neutral-200
            pt-5 text-xs text-neutral-500
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          <p>
            © {new Date().getFullYear()} FECRM. All rights reserved.
          </p>

          <p className="font-medium tracking-wide text-neutral-600">
            Future Enterprise CRM
          </p>
        </div>
      </div>
    </footer>
  );
}
