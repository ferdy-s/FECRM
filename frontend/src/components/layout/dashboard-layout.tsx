"use client";

import type {
  ReactNode,
} from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

import {
  AppSidebar,
} from "./app-sidebar";

import {
  AppHeader,
} from "./app-header";

import {
  AppBreadcrumb,
} from "./app-breadcrumb";

interface Props {

  children: ReactNode;

}

export function DashboardLayout({

  children,

}: Props) {

  return (

    <SidebarProvider

      defaultOpen

    >

      {/* ===================================================== */}
      {/* SIDEBAR */}
      {/* ===================================================== */}

      <AppSidebar />

      {/* ===================================================== */}
      {/* MAIN */}
      {/* ===================================================== */}

      <SidebarInset

        className="
          min-w-0
          min-h-screen
          bg-muted/30
        "

      >

        {/* ===================================================== */}
        {/* HEADER */}
        {/* ===================================================== */}

     <header
  className="
    sticky
    top-0
    z-40
    border-b
    bg-background
  "
>

    <AppHeader />

</header>

        {/* ===================================================== */}
        {/* CONTENT */}
        {/* ===================================================== */}

      <main
  className="
    min-w-0
    flex-1
    overflow-auto
    bg-muted/20
  "
>

  <div
    className="
      mx-auto
      w-full
      max-w-[1800px]
      min-w-0
      space-y-6
      px-3
      py-4
      sm:px-4
      sm:py-5
      lg:px-6
      lg:py-6
    "
  >

    <AppBreadcrumb />

    {children}

  </div>

</main>

      </SidebarInset>

    </SidebarProvider>

  );

}
