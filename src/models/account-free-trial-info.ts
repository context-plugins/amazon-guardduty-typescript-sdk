import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourcesFreeTrialSchema, type DataSourcesFreeTrial } from "./data-sources-free-trial.js";
import {
  freeTrialFeatureConfigurationResultSchema,
  type FreeTrialFeatureConfigurationResult,
} from "./free-trial-feature-configuration-result.js";

export type AccountFreeTrialInfo = {
  /** The account identifier of the GuardDuty member account. */
  accountId?: string;
  dataSources?: DataSourcesFreeTrial;
  /** A list of features enabled for the GuardDuty account. */
  features?: FreeTrialFeatureConfigurationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountFreeTrialInfoSchema: Schema<AccountFreeTrialInfo> = s.object<AccountFreeTrialInfo>(
  {
    accountId: s.optional(s.string()),
    dataSources: s.optional(s.lazy(() => dataSourcesFreeTrialSchema)),
    features: s.optional(s.array(s.lazy(() => freeTrialFeatureConfigurationResultSchema))),
    _keysMap: {
      accountId: "AccountId",
      dataSources: "DataSources",
      features: "Features",
    },
  },
  { additionalProperties: s.json() },
);
