-- These checks enforce the allowed values for both Prisma and direct SQL writes.
CREATE TABLE "products" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "sku" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "collection" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "price_paise" INTEGER NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "products_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "products_collection_check" CHECK ("collection" IN ('boys', 'girls')),
  CONSTRAINT "products_category_check" CHECK ("category" IN ('party', 'ethnic', 'casuals', 'shirts', 'pants', 'tshirts', 'co-ords')),
  CONSTRAINT "products_price_paise_check" CHECK ("price_paise" >= 0)
);

CREATE TABLE "product_images" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "product_id" UUID NOT NULL,
  "url" TEXT NOT NULL,
  "public_id" TEXT NOT NULL,
  "position" INTEGER NOT NULL,
  CONSTRAINT "product_images_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "product_images_position_check" CHECK ("position" BETWEEN 0 AND 3),
  CONSTRAINT "product_images_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "products_sku_key" ON "products"("sku");
CREATE INDEX "products_collection_category_idx" ON "products"("collection", "category");
CREATE UNIQUE INDEX "product_images_product_id_position_key" ON "product_images"("product_id", "position");
