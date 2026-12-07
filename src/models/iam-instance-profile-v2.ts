import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamInstanceProfileV2 = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that share the same IAM
   * instance profile.
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamInstanceProfileV2Schema: Schema<IamInstanceProfileV2> = s.object<IamInstanceProfileV2>(
  {
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
