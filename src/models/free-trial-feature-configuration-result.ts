import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAmazonGuardDutyDetectorApiSchema,
  type NameAmazonGuardDutyDetectorApi,
} from "./name-amazon-guard-duty-detector-api.js";

export type FreeTrialFeatureConfigurationResult = {
  /** The name of the feature for which the free trial is configured. */
  name?: NameAmazonGuardDutyDetectorApi;
  /** The number of the remaining free trial days for the feature. */
  freeTrialDaysRemaining?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTrialFeatureConfigurationResultSchema: Schema<FreeTrialFeatureConfigurationResult> =
  s.object<FreeTrialFeatureConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameAmazonGuardDutyDetectorApiSchema)),
      freeTrialDaysRemaining: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        freeTrialDaysRemaining: "FreeTrialDaysRemaining",
      },
    },
    { additionalProperties: s.json() },
  );
