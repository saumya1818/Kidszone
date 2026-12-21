CREATE TABLE "product_code_counters" (
  "prefix" TEXT NOT NULL,
  "last_value" BIGINT NOT NULL,
  CONSTRAINT "product_code_counters_pkey" PRIMARY KEY ("prefix"),
  CONSTRAINT "product_code_counters_prefix_check" CHECK ("prefix" ~ '^[A-Z]{4}$'),
  CONSTRAINT "product_code_counters_last_value_check" CHECK ("last_value" >= 1)
);
-- Preserve any existing codes that already follow the requested convention.
INSERT INTO "product_code_counters" ("prefix", "last_value")
SELECT LEFT("sku", 4), MAX(SUBSTRING("sku" FROM 5)::BIGINT)
FROM "products"
WHERE CASE WHEN "sku" ~ '^[A-Z]{4}[0-9]{1,18}$' THEN SUBSTRING("sku" FROM 5)::BIGINT >= 1 ELSE false END
GROUP BY LEFT("sku", 4);
