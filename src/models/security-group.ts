import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroup = {
  /** The security group ID of the EC2 instance. */
  groupId?: string;
  /** The security group name of the EC2 instance. */
  groupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupSchema: Schema<SecurityGroup> = s.object<SecurityGroup>(
  {
    groupId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    _keysMap: {
      groupId: "GroupId",
      groupName: "GroupName",
    },
  },
  { additionalProperties: s.json() },
);
