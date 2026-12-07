import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2Image = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that were launched with
   * the same Amazon Machine Image (AMI).
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ImageSchema: Schema<Ec2Image> = s.object<Ec2Image>(
  {
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
