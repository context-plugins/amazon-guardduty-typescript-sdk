import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageAccountResultSchema, type UsageAccountResult } from "./usage-account-result.js";
import { usageDataSourceResultSchema, type UsageDataSourceResult } from "./usage-data-source-result.js";
import { usageFeatureResultSchema, type UsageFeatureResult } from "./usage-feature-result.js";
import { usageResourceResultSchema, type UsageResourceResult } from "./usage-resource-result.js";
import { usageTopAccountsResultSchema, type UsageTopAccountsResult } from "./usage-top-accounts-result.js";

export type UsageStatistics = {
  /** The usage statistic sum organized by account ID. */
  sumByAccount?: UsageAccountResult[];
  /**
   * Lists the top 50 accounts by feature that have generated the most GuardDuty usage, in the order
   * from most to least expensive. Currently, this doesn't support RDS_LOGIN_EVENTS.
   */
  topAccountsByFeature?: UsageTopAccountsResult[];
  /** The usage statistic sum organized by on data source. */
  sumByDataSource?: UsageDataSourceResult[];
  /** The usage statistic sum organized by resource. */
  sumByResource?: UsageResourceResult[];
  /**
   * Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to
   * least expensive.
   */
  topResources?: UsageResourceResult[];
  /** The usage statistic sum organized by feature. */
  sumByFeature?: UsageFeatureResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageStatisticsSchema: Schema<UsageStatistics> = s.object<UsageStatistics>(
  {
    sumByAccount: s.optional(s.array(s.lazy(() => usageAccountResultSchema))),
    topAccountsByFeature: s.optional(s.array(s.lazy(() => usageTopAccountsResultSchema))),
    sumByDataSource: s.optional(s.array(s.lazy(() => usageDataSourceResultSchema))),
    sumByResource: s.optional(s.array(s.lazy(() => usageResourceResultSchema))),
    topResources: s.optional(s.array(s.lazy(() => usageResourceResultSchema))),
    sumByFeature: s.optional(s.array(s.lazy(() => usageFeatureResultSchema))),
    _keysMap: {
      sumByAccount: "SumByAccount",
      topAccountsByFeature: "TopAccountsByFeature",
      sumByDataSource: "SumByDataSource",
      sumByResource: "SumByResource",
      topResources: "TopResources",
      sumByFeature: "SumByFeature",
    },
  },
  { additionalProperties: s.json() },
);
