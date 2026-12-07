import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Product = {
  /** The name of the product. */
  name: string;
  /** The specific feature within the product that produced the investigation. */
  feature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productSchema: Schema<Product> = s.object<Product>(
  {
    name: s.string(),
    feature: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      feature: "Feature",
    },
  },
  { additionalProperties: s.json() },
);
