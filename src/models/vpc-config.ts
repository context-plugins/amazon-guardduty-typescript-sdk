import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupSchema, type SecurityGroup } from "./security-group.js";

export type VpcConfig = {
  /** The identifiers of the subnets that are associated with your Lambda function. */
  subnetIds?: string[];
  /** The identifier of the Amazon Virtual Private Cloud. */
  vpcId?: string;
  /** The identifier of the security group attached to the Lambda function. */
  securityGroups?: SecurityGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigSchema: Schema<VpcConfig> = s.object<VpcConfig>(
  {
    subnetIds: s.optional(s.array(s.string())),
    vpcId: s.optional(s.string()),
    securityGroups: s.optional(s.array(s.lazy(() => securityGroupSchema))),
    _keysMap: {
      subnetIds: "SubnetIds",
      vpcId: "VpcId",
      securityGroups: "SecurityGroups",
    },
  },
  { additionalProperties: s.json() },
);
