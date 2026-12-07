import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privateIpAddressDetailsSchema, type PrivateIpAddressDetails } from "./private-ip-address-details.js";
import { securityGroupSchema, type SecurityGroup } from "./security-group.js";

export type NetworkInterface = {
  /** A list of IPv6 addresses for the EC2 instance. */
  ipv6Addresses?: string[];
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The private DNS name of the EC2 instance. */
  privateDnsName?: string;
  /** The private IP address of the EC2 instance. */
  privateIpAddress?: string;
  /** Other private IP address information of the EC2 instance. */
  privateIpAddresses?: PrivateIpAddressDetails[];
  /** The public DNS name of the EC2 instance. */
  publicDnsName?: string;
  /** The public IP address of the EC2 instance. */
  publicIp?: string;
  /** The security groups associated with the EC2 instance. */
  securityGroups?: SecurityGroup[];
  /** The subnet ID of the EC2 instance. */
  subnetId?: string;
  /** The VPC ID of the EC2 instance. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    ipv6Addresses: s.optional(s.array(s.string())),
    networkInterfaceId: s.optional(s.string()),
    privateDnsName: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
    privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpAddressDetailsSchema))),
    publicDnsName: s.optional(s.string()),
    publicIp: s.optional(s.string()),
    securityGroups: s.optional(s.array(s.lazy(() => securityGroupSchema))),
    subnetId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    _keysMap: {
      ipv6Addresses: "Ipv6Addresses",
      networkInterfaceId: "NetworkInterfaceId",
      privateDnsName: "PrivateDnsName",
      privateIpAddress: "PrivateIpAddress",
      privateIpAddresses: "PrivateIpAddresses",
      publicDnsName: "PublicDnsName",
      publicIp: "PublicIp",
      securityGroups: "SecurityGroups",
      subnetId: "SubnetId",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
