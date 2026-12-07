import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { totalSchema, type Total } from "./total.js";

export type UsageResourceResult = {
  /** The Amazon Web Services resource that generated usage. */
  resource?: string;
  total?: Total;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageResourceResultSchema: Schema<UsageResourceResult> = s.object<UsageResourceResult>(
  {
    resource: s.optional(s.string()),
    total: s.optional(s.lazy(() => totalSchema)),
    _keysMap: {
      resource: "Resource",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
