import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privateIpAddressDetailsSchema, type PrivateIpAddressDetails } from "./private-ip-address-details.js";
import { securityGroupSchema, type SecurityGroup } from "./security-group.js";

export type Ec2NetworkInterface = {
  /** A list of IPv6 addresses for the Amazon EC2 instance. */
  ipv6Addresses?: string[];
  /** Other private IP address information of the Amazon EC2 instance. */
  privateIpAddresses?: PrivateIpAddressDetails[];
  /** The public IP address of the Amazon EC2 instance. */
  publicIp?: string;
  /** The security groups associated with the Amazon EC2 instance. */
  securityGroups?: SecurityGroup[];
  /** The subnet ID of the Amazon EC2 instance. */
  subNetId?: string;
  /** The VPC ID of the Amazon EC2 instance. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2NetworkInterfaceSchema: Schema<Ec2NetworkInterface> = s.object<Ec2NetworkInterface>(
  {
    ipv6Addresses: s.optional(s.array(s.string())),
    privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressDetailsSchema))),
    publicIp: s.optional(s.string()),
    securityGroups: s.optional(s.array(s.lazy(() => securityGroupSchema))),
    subNetId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    _keysMap: {
      ipv6Addresses: "Ipv6Addresses",
      privateIpAddresses: "PrivateIpAddresses",
      publicIp: "PublicIp",
      securityGroups: "SecurityGroups",
      subNetId: "SubNetId",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
