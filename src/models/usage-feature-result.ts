import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  featureUsageFeatureResultSchema,
  type FeatureUsageFeatureResult,
} from "./feature-usage-feature-result.js";
import { totalSchema, type Total } from "./total.js";

export type UsageFeatureResult = {
  /** The feature that generated the usage cost. */
  feature?: FeatureUsageFeatureResult;
  total?: Total;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageFeatureResultSchema: Schema<UsageFeatureResult> = s.object<UsageFeatureResult>(
  {
    feature: s.optional(s.lazy(() => featureUsageFeatureResultSchema)),
    total: s.optional(s.lazy(() => totalSchema)),
    _keysMap: {
      feature: "Feature",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
