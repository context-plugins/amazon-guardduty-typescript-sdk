import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productSchema, type Product } from "./product.js";

export type InvestigationMetadata = {
  /** The version of the investigation engine that produced the results. */
  version: string;
  product: Product;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationMetadataSchema: Schema<InvestigationMetadata> = s.object<InvestigationMetadata>(
  {
    version: s.string(),
    product: productSchema,
    _keysMap: {
      version: "Version",
      product: "Product",
    },
  },
  { additionalProperties: s.json() },
);
