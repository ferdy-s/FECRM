"use client";

import {
  useState,
} from "react";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import {
  Button,
} from "@/components/ui/button";

import {
  Plus,
} from "lucide-react";

import {
  CreateLeadForm,
} from "./create-lead-form";

export function CreateLeadDrawer() {

  const [
    open,
    setOpen,
  ] = useState(false);

  return (

    <Drawer
      open={open}
      onOpenChange={setOpen}
    >

      <DrawerTrigger asChild>

        <Button>

          <Plus className="mr-2 h-4 w-4"/>

          Create Lead

        </Button>

      </DrawerTrigger>

      <DrawerContent className="h-[88dvh] max-h-[88dvh] p-0 sm:h-[90dvh] sm:max-h-[90dvh]">

        <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-t-2xl bg-background">

          <DrawerHeader>

            <DrawerTitle>

              Create New Lead

            </DrawerTitle>

            <DrawerDescription>
              Capture the contact, source, and owner so the sales team knows the next step.
            </DrawerDescription>

          </DrawerHeader>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 sm:px-6">

            <CreateLeadForm
              onSuccess={() => setOpen(false)}
            />

          </div>

        </div>

      </DrawerContent>

    </Drawer>

  );

}
