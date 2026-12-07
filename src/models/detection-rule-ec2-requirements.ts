import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectionRuleEc2Requirements = {
  /** The minimum GuardDuty agent version required to run the rule on Amazon EC2. */
  minAgentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleEc2RequirementsSchema: Schema<DetectionRuleEc2Requirements> =
  s.object<DetectionRuleEc2Requirements>(
    {
      minAgentVersion: s.optional(s.string()),
      _keysMap: {
        minAgentVersion: "MinAgentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
