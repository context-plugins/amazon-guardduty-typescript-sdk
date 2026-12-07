import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2LaunchTemplate = {
  /**
   * A list of unique identifiers for the compromised Amazon EC2 instances that share the same
   * Amazon EC2 launch template.
   */
  ec2InstanceUids?: string[];
  /** Version of the EC2 launch template. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2LaunchTemplateSchema: Schema<Ec2LaunchTemplate> = s.object<Ec2LaunchTemplate>(
  {
    ec2InstanceUids: s.optional(s.array(s.string())),
    version: s.optional(s.string()),
    _keysMap: {
      ec2InstanceUids: "Ec2InstanceUids",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
