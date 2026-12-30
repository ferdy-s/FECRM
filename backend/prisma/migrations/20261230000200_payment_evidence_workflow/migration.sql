ALTER TABLE "invoices"
ADD COLUMN "midtransExpiresAt" TIMESTAMP(3);

ALTER TABLE "payments"
ADD COLUMN "rejectionReason" TEXT;
