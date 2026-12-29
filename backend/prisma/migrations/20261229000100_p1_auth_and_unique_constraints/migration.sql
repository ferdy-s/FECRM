-- Refuse to add unique indexes if existing data already violates them.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "invoices"
    WHERE "invoiceNumber" IS NOT NULL
    GROUP BY "invoiceNumber"
    HAVING COUNT(*) > 1
  ) THEN
    RAISE EXCEPTION 'Duplicate invoiceNumber values exist; reconcile them before applying this migration.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "payments"
    WHERE "midtransTransactionId" IS NOT NULL
    GROUP BY "midtransTransactionId"
    HAVING COUNT(*) > 1
  ) THEN
    RAISE EXCEPTION 'Duplicate midtransTransactionId values exist; reconcile them before applying this migration.';
  END IF;
END $$;

ALTER TABLE "auths"
ADD COLUMN "tokenVersion" INTEGER NOT NULL DEFAULT 0;

CREATE TABLE "invoice_sequences" (
  "year" INTEGER NOT NULL,
  "nextSequence" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "invoice_sequences_pkey" PRIMARY KEY ("year")
);

INSERT INTO "invoice_sequences" ("year", "nextSequence")
SELECT
  split_part("invoiceNumber", '-', 2)::INTEGER,
  MAX(split_part("invoiceNumber", '-', 3)::INTEGER)
FROM "invoices"
WHERE "invoiceKind" = 'MASTER'
  AND "invoiceNumber" ~ '^INV-[0-9]{4}-[0-9]+$'
GROUP BY split_part("invoiceNumber", '-', 2)::INTEGER;

CREATE UNIQUE INDEX "invoices_invoiceNumber_key"
ON "invoices"("invoiceNumber");

CREATE UNIQUE INDEX "payments_midtransTransactionId_key"
ON "payments"("midtransTransactionId");
