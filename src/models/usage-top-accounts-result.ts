import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featureSchema, type Feature } from "./feature.js";
import { usageTopAccountResultSchema, type UsageTopAccountResult } from "./usage-top-account-result.js";

export type UsageTopAccountsResult = {
  /**
   * Features by which you can generate the usage statistics. RDS_LOGIN_EVENTS is currently not
   * supported with topAccountsByFeature.
   */
  feature?: Feature;
  /** The accounts that contributed to the total usage cost. */
  accounts?: UsageTopAccountResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageTopAccountsResultSchema: Schema<UsageTopAccountsResult> = s.object<UsageTopAccountsResult>(
  {
    feature: s.optional(s.lazy(() => featureSchema)),
    accounts: s.optional(s.array(s.lazy(() => usageTopAccountResultSchema))),
    _keysMap: {
      feature: "Feature",
      accounts: "Accounts",
    },
  },
  { additionalProperties: s.json() },
);
