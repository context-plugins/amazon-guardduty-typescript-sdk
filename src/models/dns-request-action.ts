import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsRequestAction = {
  /** The domain information for the DNS query. */
  domain?: string;
  /**
   * The network connection protocol observed in the activity that prompted GuardDuty to generate
   * the finding.
   */
  protocol?: string;
  /** Indicates whether the targeted port is blocked. */
  blocked?: boolean;
  /**
   * The second and top level domain involved in the activity that potentially prompted GuardDuty to
   * generate this finding. For a list of top-level and second-level domains, see public suffix
   * list.
   */
  domainWithSuffix?: string;
  /**
   * The Amazon Web Services account ID that owns the VPC through which the DNS request was made.
   */
  vpcOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsRequestActionSchema: Schema<DnsRequestAction> = s.object<DnsRequestAction>(
  {
    domain: s.optional(s.string()),
    protocol: s.optional(s.string()),
    blocked: s.optional(s.boolean()),
    domainWithSuffix: s.optional(s.string()),
    vpcOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      domain: "Domain",
      protocol: "Protocol",
      blocked: "Blocked",
      domainWithSuffix: "DomainWithSuffix",
      vpcOwnerAccountId: "VpcOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
