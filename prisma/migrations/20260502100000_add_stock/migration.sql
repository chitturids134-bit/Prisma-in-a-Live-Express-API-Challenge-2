-- Add stock field to Product with safe default.
ALTER TABLE "Product"
ADD COLUMN "stock" INTEGER NOT NULL DEFAULT 0;
