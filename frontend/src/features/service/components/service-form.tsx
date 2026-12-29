"use client";

import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";

import {
  useCreateService,
  useUpdateService,
} from "@/hooks/use-service-management";
import {
  createServiceSchema,
  type CreateServiceFormValues,
} from "@/schemas/service.schema";

import type { Service } from "@/types/service";

interface ServiceFormProps {
  service?: Service;
  onSuccess?: () => void;
}

export function ServiceForm({
  service,
  onSuccess,
}: ServiceFormProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const createMutation = useCreateService();
  const updateMutation = useUpdateService();

  const isEditing = Boolean(service);

const form = useForm<CreateServiceFormValues>({
  resolver: zodResolver(createServiceSchema),
    defaultValues: {
      name: "",
      price: 0,
    },
  });

  useEffect(() => {
    if (service) {
      form.reset({
        name: service.name,
        price: Number(service.price),
      });
    }
  }, [service, form]);

  async function onSubmit(
  values: CreateServiceFormValues
) {
    if (isEditing && service) {
      await updateMutation.mutateAsync({
        id: service.id,
        data: values,
      });
    } else {
      await createMutation.mutateAsync(values);
    }

    form.reset();

    onSuccess?.();
  }

  return (
    <>
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(() => setConfirmOpen(true))}
        className="space-y-6"
      >
        <Card size="sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Service information</CardTitle>
            <CardDescription>Set the service name and standard price used for deal estimates.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 pt-0 sm:grid-cols-2 sm:gap-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Service Name
              </FormLabel>

              <FormControl>
                <Input
                  placeholder="Website Development"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Price
              </FormLabel>

              <FormControl>
                <Input
                  type="number"
                  min={0}
                  placeholder="500000"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(
                      Number(e.target.value)
                    )
                  }
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

          </CardContent>
        </Card>

        <div className="flex justify-end border-t pt-4">
          <Button
            type="submit"
            className="h-11 w-full sm:w-auto"
            disabled={
              createMutation.isPending ||
              updateMutation.isPending
            }
          >
            {isEditing
              ? "Update Service"
              : "Create Service"}
          </Button>
        </div>
      </form>
    </Form>
    <ConfirmationAlertDialog
      open={confirmOpen}
      onOpenChange={setConfirmOpen}
      title={isEditing ? "Save service changes?" : "Create this service?"}
      description={`${form.getValues("name") || "This service"} will be ${isEditing ? "updated in" : "added to"} the service catalog.`}
      confirmLabel={isEditing ? "Save changes" : "Create service"}
      pending={createMutation.isPending || updateMutation.isPending}
      onConfirm={() => form.handleSubmit(onSubmit)()}
    />
    </>
  );
}
