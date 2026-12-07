import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectionRuleEcsFargateRequirements = {
  /**
   * The minimum GuardDuty agent version required to run the rule on Amazon ECS with the Fargate
   * launch type.
   */
  minAgentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleEcsFargateRequirementsSchema: Schema<DetectionRuleEcsFargateRequirements> =
  s.object<DetectionRuleEcsFargateRequirements>(
    {
      minAgentVersion: s.optional(s.string()),
      _keysMap: {
        minAgentVersion: "MinAgentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
