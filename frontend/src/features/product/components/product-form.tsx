"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  productSchema,
  type ProductSchema,
} from "@/schemas/product.schema";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ProductFormProps {
  defaultValues?: Partial<ProductSchema>;
  loading?: boolean;
  submitLabel?: string;
  onSubmit: (values: ProductSchema) => void | Promise<void>;
}

export function ProductForm({
  defaultValues,
  loading = false,
  submitLabel = "Simpan",
  onSubmit,
}: ProductFormProps) {
  const form = useForm<ProductSchema>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: 0,
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (!defaultValues) return;

    form.reset({
      name: defaultValues.name ?? "",
      price: defaultValues.price ?? 0,
    });
  }, [defaultValues, form]);

  const handleSubmit = async (
    values: ProductSchema
  ) => {
    await onSubmit(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="space-y-6"
      >
        <Card size="sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Product information</CardTitle>
            <CardDescription>Define the catalog name and standard unit price used in deals.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 pt-0 sm:grid-cols-2 sm:gap-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                  Product name
              </FormLabel>

              <FormControl>
                <Input
                  placeholder="e.g. FECRM Enterprise License"
                  disabled={loading}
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
                  Unit price
              </FormLabel>

              <FormControl>
                <Input
                  type="number"
                  min={0}
                  placeholder="0"
                  disabled={loading}
                  value={field.value}
                  onChange={(event) =>
                    field.onChange(
                      Number(event.target.value)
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
            disabled={loading}
          >
            {loading
              ? "Menyimpan..."
              : submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  );
}
