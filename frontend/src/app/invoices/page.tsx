"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  DashboardLayout,
} from "@/components/layout/dashboard-layout";

import {
  InvoiceKPICards,
} from "@/features/invoices/components/invoice-kpi-cards";


import {
  InvoiceTable,
} from "@/features/invoices/components/invoice-table";

import { useRole } from "@/hooks/use-role";
import { Role } from "@/constants/roles";

export default function InvoicesPage() {
  const role = useRole();
  const router = useRouter();
  const canAccessBilling = [Role.ADMIN, Role.FINANCE, Role.MANAGER].includes(role as Role);

  useEffect(() => {
    if (role && !canAccessBilling) router.replace("/deals");
  }, [canAccessBilling, role, router]);

  if (!role || !canAccessBilling) return null;

  return (

    <DashboardLayout>

      <div className="space-y-6">

        <InvoiceKPICards />

        <InvoiceTable />

      </div>

    </DashboardLayout>

  );

}
