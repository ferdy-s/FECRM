
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const PROJECT_DOCUMENTATION =
  "https://fertechtive.vercel.app/portfolio/future-enterprise-crm";

const links = [
  { label: "Overview", href: "#about" },
  { label: "Capabilities", href: "#why" },
  { label: "Contact", href: "#cta" },
];

export function LandingNavbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const shouldShow = window.scrollY > 40;

        setVisible((previous) =>
          previous === shouldShow ? previous : shouldShow
        );

        if (!shouldShow) {
          setOpen(false);
        }

        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      aria-hidden={!visible}
      className={`
        fixed inset-x-0 top-0 z-50
        border-b border-neutral-200
        bg-white/95 backdrop-blur-md
        transition-all duration-300
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }
      `}
    >
      {/* SAME CONTAINER AS HERO */}
      <div
        className="
          mx-auto flex h-[72px] w-full
          max-w-[1720px] items-center
          justify-between gap-4
          px-5 sm:px-8
          lg:px-12 xl:px-16 2xl:px-20
        "
      >
        {/* BRAND */}
        <Link
          href="/"
          aria-label="FECRM home"
          tabIndex={visible ? 0 : -1}
          className="flex shrink-0 items-center gap-3"
        >
          <span
            className="
              flex size-10 items-center
              justify-center rounded-xl
              bg-[#241044] text-base
              font-bold text-white
            "
          >
            F
          </span>

          <span>
            <span className="block text-base font-bold leading-5 tracking-tight text-neutral-950">
              FECRM
            </span>

            <span className="mt-1 block text-[11px] leading-3 text-neutral-500">
              Future Enterprise CRM
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="
            hidden items-center gap-8
            lg:flex xl:gap-10
          "
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={visible ? 0 : -1}
              className="
                text-sm font-medium
                text-neutral-600
                transition-colors
                hover:text-[#4C1D95]
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <Button
            asChild
            variant="ghost"
            className="
              h-10 px-4 text-sm font-medium
              text-neutral-700
              hover:bg-[#F3EFFA]
              hover:text-[#4C1D95]
            "
          >
            <a
              href={PROJECT_DOCUMENTATION}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookOpen className="mr-2 size-4" />
              Project Documentation
            </a>
          </Button>

          <Button
            asChild
            variant="ghost"
            className="
              h-10 px-4 text-sm font-medium
              text-neutral-700
              hover:text-[#4C1D95]
            "
          >
            <Link href="#about">Explore</Link>
          </Button>

          <Button
            asChild
            className="
              h-10 rounded-full
              bg-[#241044] px-6
              text-sm font-semibold text-white
              hover:bg-[#3B176B]
            "
          >
            <Link href="/login">
              Login
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          tabIndex={visible ? 0 : -1}
          className="
            size-10 shrink-0
            border-neutral-200
            text-neutral-800
            hover:border-[#9B83C2]
            hover:bg-[#F7F4FB]
            md:hidden
          "
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && visible && (
        <nav
          aria-label="Mobile navigation"
          className="
            border-t border-neutral-200
            bg-white px-5 py-4
            md:hidden
          "
        >
          <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                  rounded-lg px-3 py-3
                  text-sm font-medium
                  text-neutral-700
                  transition-colors
                  hover:bg-[#F3EFFA]
                  hover:text-[#4C1D95]
                "
              >
                {item.label}
              </a>
            ))}

            <div className="mt-3 grid gap-2 border-t border-neutral-200 pt-4">
              <Button
                asChild
                variant="outline"
                className="
                  h-11 justify-center
                  border-neutral-300
                  text-neutral-800
                  hover:border-[#9B83C2]
                  hover:bg-[#F7F4FB]
                  hover:text-[#4C1D95]
                "
              >
                <a
                  href={PROJECT_DOCUMENTATION}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BookOpen className="mr-2 size-4" />
                  Project Documentation
                  <ArrowRight className="ml-2 size-4" />
                </a>
              </Button>

              <Button
                asChild
                className="
                  h-11 bg-[#241044]
                  text-white hover:bg-[#3B176B]
                "
              >
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                >
                  Login to FECRM
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
