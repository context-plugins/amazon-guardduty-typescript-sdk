import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceUsageCriteriaSchema, type DataSourceUsageCriteria } from "./data-source-usage-criteria.js";
import { featureUsageCriteriaSchema, type FeatureUsageCriteria } from "./feature-usage-criteria.js";

export type UsageCriteria = {
  /** The account IDs to aggregate usage statistics from. */
  accountIds?: string[];
  /** The data sources to aggregate usage statistics from. */
  dataSources?: DataSourceUsageCriteria[];
  /** The resources to aggregate usage statistics from. Only accepts exact resource names. */
  resources?: string[];
  /** The features to aggregate usage statistics from. */
  features?: FeatureUsageCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageCriteriaSchema: Schema<UsageCriteria> = s.object<UsageCriteria>(
  {
    accountIds: s.optional(s.array(s.string())),
    dataSources: s.optional(s.array(s.lazy(() => dataSourceUsageCriteriaSchema))),
    resources: s.optional(s.array(s.string())),
    features: s.optional(s.array(s.lazy(() => featureUsageCriteriaSchema))),
    _keysMap: {
      accountIds: "AccountIds",
      dataSources: "DataSources",
      resources: "Resources",
      features: "Features",
    },
  },
  { additionalProperties: s.json() },
);
