import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import {
  nameAmazonGuardDutyCustomDetectionRuleApiSchema,
  type NameAmazonGuardDutyCustomDetectionRuleApi,
} from "./name-amazon-guard-duty-custom-detection-rule-api.js";

export type DetectionRuleFilter = {
  /** The name of the field to filter by. */
  name: NameAmazonGuardDutyCustomDetectionRuleApi;
  /** The values to match against the specified filter name. */
  values: string[];
  /** The condition to apply to the filter. For example, EQUALS or CONTAINS. */
  condition?: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleFilterSchema: Schema<DetectionRuleFilter> = s.object<DetectionRuleFilter>(
  {
    name: nameAmazonGuardDutyCustomDetectionRuleApiSchema,
    values: s.array(s.string()),
    condition: s.optional(s.lazy(() => conditionSchema)),
    _keysMap: {
      name: "Name",
      values: "Values",
      condition: "Condition",
    },
  },
  { additionalProperties: s.json() },
);
