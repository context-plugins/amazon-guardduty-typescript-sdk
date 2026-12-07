import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { totalSchema, type Total } from "./total.js";

export type UsageTopAccountResult = {
  /** The unique account ID. */
  accountId?: string;
  total?: Total;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageTopAccountResultSchema: Schema<UsageTopAccountResult> = s.object<UsageTopAccountResult>(
  {
    accountId: s.optional(s.string()),
    total: s.optional(s.lazy(() => totalSchema)),
    _keysMap: {
      accountId: "AccountId",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
