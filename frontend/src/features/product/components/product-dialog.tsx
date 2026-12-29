"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ProductForm } from "./product-form";

import {
  useCreateProduct,
  useUpdateProduct,
} from "@/hooks/use-product-management";

import type { Product } from "@/types/product";
import type { ProductSchema } from "@/schemas/product.schema";
import { ConfirmationAlertDialog } from "@/components/common/confirmation-alert-dialog";

interface ProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product;
}

export function ProductDialog({
  open,
  onOpenChange,
  product,
}: ProductDialogProps) {
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const isEdit = Boolean(product);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingValues, setPendingValues] = useState<ProductSchema | null>(null);

  useEffect(() => {
    if (!open) {
      createProduct.reset();
      updateProduct.reset();
    }
  }, [open, createProduct, updateProduct]);

  const handleSubmit = (
    values: ProductSchema
  ) => {
    setPendingValues(values);
    setConfirmOpen(true);
  };

  const confirmSubmit = async () => {
    if (!pendingValues) return false;
    try {
      if (isEdit && product) {
        await updateProduct.mutateAsync({
          id: product.id,
          payload: pendingValues,
        });
      } else {
        await createProduct.mutateAsync(pendingValues);
      }

      onOpenChange(false);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return (
    <>
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? "Edit Product"
              : "Create Product"}
          </DialogTitle>

          <DialogDescription>
            {isEdit
              ? "Update the selected product information."
              : "Create a new product that can be used in deals and transactions."}
          </DialogDescription>
        </DialogHeader>

        <ProductForm
          defaultValues={
            product
              ? {
                  name: product.name,
                  price: product.price,
                }
              : undefined
          }
          loading={
            createProduct.isPending ||
            updateProduct.isPending
          }
          submitLabel={
            isEdit
              ? "Update Product"
              : "Create Product"
          }
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
    <ConfirmationAlertDialog
      open={confirmOpen}
      onOpenChange={setConfirmOpen}
      title={isEdit ? "Save product changes?" : "Create this product?"}
      description={isEdit
        ? `Save the updated details for ${pendingValues?.name ?? product?.name ?? "this product"}?`
        : `Add ${pendingValues?.name ?? "this product"} to the catalog so it can be used in deals.`}
      confirmLabel={isEdit ? "Save changes" : "Create product"}
      pending={createProduct.isPending || updateProduct.isPending}
      onConfirm={confirmSubmit}
    />
    </>
  );
}
