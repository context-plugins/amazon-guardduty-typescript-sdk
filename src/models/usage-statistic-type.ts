import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of usage statistics to retrieve. */
export const UsageStatisticType = {
  SumByAccount: "SUM_BY_ACCOUNT",
  SumByDataSource: "SUM_BY_DATA_SOURCE",
  SumByResource: "SUM_BY_RESOURCE",
  TopResources: "TOP_RESOURCES",
  SumByFeatures: "SUM_BY_FEATURES",
  TopAccountsByFeature: "TOP_ACCOUNTS_BY_FEATURE",
} as const;
export type UsageStatisticType = (typeof UsageStatisticType)[keyof typeof UsageStatisticType] | (string & {});

export const usageStatisticTypeSchema: EnumSchema<UsageStatisticType> =
  s.enumOf<UsageStatisticType>(UsageStatisticType);
