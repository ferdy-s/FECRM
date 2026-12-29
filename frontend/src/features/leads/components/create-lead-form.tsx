"use client";

import { useEffect, useState } from "react";

import { useCreateLeadForm } from "../hooks/use-create-lead-form";

import { useCreateLead } from "@/hooks/use-create-lead";
import { useLeadSources } from "@/hooks/use-lead-sources";
import { useSalesUsers } from "@/hooks/use-sales-users";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Input,
} from "@/components/ui/input";

import {
  Textarea,
} from "@/components/ui/textarea";

import {
  Button,
} from "@/components/ui/button";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  onSuccess?: () => void;
}

export function CreateLeadForm({
  onSuccess,
}: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const form =
    useCreateLeadForm();

  const createLead =
    useCreateLead();

  const {
    data: sources = [],
  } = useLeadSources();

  const {
    data: users = [],
  } = useSalesUsers();

  const onSubmit = form.handleSubmit(() => setConfirmOpen(true));

  const confirmCreate = () => form.handleSubmit(async (values) => {
    try {
      await createLead.mutateAsync(values);
      form.reset({ country: "Indonesia" });
      onSuccess?.();
      return true;
    } catch {
      return false;
    }
  })();

  useEffect(() => {

    form.setValue(
      "country",
      "Indonesia"
    );

  }, [form]);

  return (
    <>
    <Form {...form}>

      <form
        onSubmit={onSubmit}
        className="space-y-4 sm:space-y-5"
      >
        <Card size="sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Contact details</CardTitle>
            <CardDescription>Start with the person and company you are working with.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Contact Name
                </FormLabel>

                <FormControl>

                  <Input
                    placeholder="Manda Putri"
                    {...field}
                  />

                </FormControl>

                <FormMessage />

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Company
                </FormLabel>

                <FormControl>

                  <Input
                    placeholder="PT Hutama Karya"
                    {...field}
                  />

                </FormControl>

                <FormMessage />

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (

              <FormItem>

                <FormLabel>Email</FormLabel>

                <FormControl>

                  <Input
                    type="email"
                    {...field}
                  />

                </FormControl>

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Phone
                </FormLabel>

                <FormControl>

                  <Input
                    {...field}
                  />

                </FormControl>

              </FormItem>

            )}
          />

        </div>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Location</CardTitle>
            <CardDescription>Add the lead’s business address for account context.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (

            <FormItem>

              <FormLabel>
                Address
              </FormLabel>

              <Textarea
                rows={3}
                {...field}
              />

            </FormItem>

          )}
        />

        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">

          <FormField
            control={form.control}
            name="district"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  District
                </FormLabel>

                <Input {...field} />

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  City
                </FormLabel>

                <Input {...field} />

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="province"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Province
                </FormLabel>

                <Input {...field} />

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="postalCode"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Postal Code
                </FormLabel>

                <Input {...field} />

              </FormItem>

            )}
          />

        </div>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Ownership and source</CardTitle>
            <CardDescription>Set the acquisition channel and the teammate responsible for follow-up.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">

          <FormField
            control={form.control}
            name="sourceId"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Lead Source
                </FormLabel>

                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                >

                  <SelectTrigger>

                    <SelectValue placeholder="Select source" />

                  </SelectTrigger>

                  <SelectContent>

                    {sources.map((source) => (

                      <SelectItem
                        key={source.id}
                        value={source.id}
                      >
                        {source.name}
                      </SelectItem>

                    ))}

                  </SelectContent>

                </Select>

              </FormItem>

            )}
          />

          <FormField
            control={form.control}
            name="assignedTo"
            render={({ field }) => (

              <FormItem>

                <FormLabel>
                  Assign To
                </FormLabel>

                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                >

                  <SelectTrigger>

                    <SelectValue placeholder="Select sales" />

                  </SelectTrigger>

                  <SelectContent>

                    {users.map((user) => (

                      <SelectItem
                        key={user.id}
                        value={user.id}
                      >
                        {user.name}
                      </SelectItem>

                    ))}

                  </SelectContent>

                </Select>

              </FormItem>

            )}
          />

        </div>
          </CardContent>
        </Card>

        <div className="flex justify-end border-t pt-4">
          <Button
            type="submit"
            className="h-11 w-full sm:w-auto sm:min-w-40"
            disabled={createLead.isPending}
          >
            {createLead.isPending ? "Creating..." : "Create Lead"}
          </Button>
        </div>

      </form>

    </Form>
    <ConfirmationAlertDialog
      open={confirmOpen}
      onOpenChange={setConfirmOpen}
      title="Create this lead?"
      description={`Add ${form.getValues("company") || "this company"} to the pipeline and assign it for follow-up.`}
      confirmLabel="Create lead"
      pending={createLead.isPending}
      onConfirm={confirmCreate}
    />
    </>
  );

}
