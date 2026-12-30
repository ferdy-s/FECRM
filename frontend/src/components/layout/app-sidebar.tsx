
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAuthStore } from "@/stores/auth-store";
import { sidebarSections } from "@/constants/sidebar";
import { useRole } from "@/hooks/use-role";
import { Badge } from "@/components/ui/badge";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const role = useRole();
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);

  if (!role) return null;

  const sections = sidebarSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.roles.includes(role)
      ),
    }))
    .filter((section) => section.items.length > 0);

  const displayName = user?.name ?? "User";
  const initial = displayName.trim().charAt(0).toUpperCase() || "U";

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="
        border-r
        bg-background
        text-sidebar-foreground
        [--sidebar-width:16rem]
        [--sidebar-width-icon:3.5rem]
      "
    >
      {/* HEADER */}
      <SidebarHeader
        className="
          border-b
          px-4
          py-4
          group-data-[collapsible=icon]:px-2
          group-data-[collapsible=icon]:py-3
        "
      >
        <div className="flex min-h-10 items-center justify-between gap-2">
          <div className="min-w-0">
            <h1
              className="
                truncate
                text-lg
                font-bold
                leading-tight
                tracking-tight
                group-data-[collapsible=icon]:hidden
              "
            >
              FECRM
            </h1>

            <p
              className="
                mt-0.5
                truncate
                text-xs
                leading-tight
                text-muted-foreground
                group-data-[collapsible=icon]:hidden
              "
            >
              Future Enterprise CRM
            </p>

            <span
              className="
                hidden
                text-lg
                font-bold
                group-data-[collapsible=icon]:block
              "
              aria-hidden="true"
            >
              F
            </span>
          </div>

          <Badge
            className="
              shrink-0
              rounded-full
              bg-green-600
              px-2.5
              py-1
              text-[10px]
              font-semibold
              text-white
              hover:bg-green-600
              group-data-[collapsible=icon]:hidden
            "
          >
            Online
          </Badge>
        </div>
      </SidebarHeader>

      {/* NAVIGATION */}
      <SidebarContent
        className="
          overflow-x-hidden
          px-2
          py-2
        "
      >
        {sections.map((section) => (
          <SidebarGroup
            key={section.title}
            className="
              py-1
              group-data-[collapsible=icon]:py-2
            "
          >
            <SidebarGroupLabel
              className="
                mb-1
                h-7
                px-3
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.07em]
                text-muted-foreground
                group-data-[collapsible=icon]:hidden
              "
            >
              {section.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="
                          h-9
                          rounded-md
                          px-3
                          text-[13px]
                          font-medium
                          transition-colors
                          duration-150

                          hover:bg-accent
                          hover:text-accent-foreground

                          data-[active=true]:bg-sidebar-accent
                          data-[active=true]:font-semibold
                          data-[active=true]:text-sidebar-accent-foreground

                          group-data-[collapsible=icon]:justify-center
                          group-data-[collapsible=icon]:px-0
                        "
                      >
                        <Link
                          href={item.href}
                          aria-current={
                            isActive ? "page" : undefined
                          }
                        >
                          <Icon
                            className="
                              h-[17px]
                              w-[17px]
                              shrink-0
                            "
                            strokeWidth={1.8}
                          />

                          <span className="truncate">
                            {item.title}
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* USER PROFILE */}
      <SidebarFooter
        className="
          border-t
          px-3
          py-3
          group-data-[collapsible=icon]:px-2
        "
      >
        <div
          className="
            flex
            min-w-0
            items-center
            gap-2.5
            group-data-[collapsible=icon]:justify-center
          "
        >
          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-primary
              text-sm
              font-semibold
              text-primary-foreground
            "
          >
            {initial}
          </div>

          <div
            className="
              min-w-0
              flex-1
              space-y-0.5
              group-data-[collapsible=icon]:hidden
            "
          >
            <p className="truncate text-[13px] font-semibold leading-tight">
              {displayName}
            </p>

            <Badge
              variant="secondary"
              className="
                h-5
                rounded
                px-1.5
                text-[9px]
                font-medium
              "
            >
              {user?.role ?? role}
            </Badge>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
