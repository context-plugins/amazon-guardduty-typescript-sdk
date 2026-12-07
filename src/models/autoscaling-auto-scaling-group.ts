import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoscalingAutoScalingGroup = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that are part of the same
   * Auto Scaling Group.
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoscalingAutoScalingGroupSchema: Schema<AutoscalingAutoScalingGroup> =
  s.object<AutoscalingAutoScalingGroup>(
    {
      ec2InstanceUids: s.optional(s.array(s.string())),
      _keysMap: {
        ec2InstanceUids: "Ec2InstanceUids",
      },
    },
    { additionalProperties: s.json() },
  );
