import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudformationStack = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that were created as part
   * of the same CloudFormation stack.
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudformationStackSchema: Schema<CloudformationStack> = s.object<CloudformationStack>(
  {
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
