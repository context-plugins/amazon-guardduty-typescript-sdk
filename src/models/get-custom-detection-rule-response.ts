import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleDetailSchema, type RuleDetail } from "./rule-detail.js";

export type GetCustomDetectionRuleResponse = {
  rule: RuleDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomDetectionRuleResponseSchema: Schema<GetCustomDetectionRuleResponse> =
  s.object<GetCustomDetectionRuleResponse>(
    {
      rule: ruleDetailSchema,
      _keysMap: {
        rule: "Rule",
      },
    },
    { additionalProperties: s.json() },
  );
