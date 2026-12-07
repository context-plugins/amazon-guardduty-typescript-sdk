import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Total = {
  /** The total usage. */
  amount?: string;
  /** The currency unit that the amount is given in. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalSchema: Schema<Total> = s.object<Total>(
  {
    amount: s.optional(s.string()),
    unit: s.optional(s.string()),
    _keysMap: {
      amount: "Amount",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
