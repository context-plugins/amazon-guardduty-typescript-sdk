import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Observations = {
  /** The text that was unusual. */
  text?: string[];
  /** The numeric values that were unusual. */
  number?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const observationsSchema: Schema<Observations> = s.object<Observations>(
  {
    text: s.optional(s.array(s.string())),
    number: s.optional(s.array(s.int())),
    _keysMap: {
      text: "Text",
      number: "Number",
    },
  },
  { additionalProperties: s.json() },
);
