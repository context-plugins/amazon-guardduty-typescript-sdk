import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductCode = {
  /** The product code information. */
  code?: string;
  /** The product code type. */
  productType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productCodeSchema: Schema<ProductCode> = s.object<ProductCode>(
  {
    code: s.optional(s.string()),
    productType: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      productType: "ProductType",
    },
  },
  { additionalProperties: s.json() },
);
