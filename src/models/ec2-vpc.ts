import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2Vpc = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that were launched within
   * the same Virtual Private Cloud (VPC).
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2VpcSchema: Schema<Ec2Vpc> = s.object<Ec2Vpc>(
  {
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
