import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectionRuleEksRequirements = {
  /** The minimum GuardDuty agent version required to run the rule on Amazon EKS. */
  minAgentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleEksRequirementsSchema: Schema<DetectionRuleEksRequirements> =
  s.object<DetectionRuleEksRequirements>(
    {
      minAgentVersion: s.optional(s.string()),
      _keysMap: {
        minAgentVersion: "MinAgentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
