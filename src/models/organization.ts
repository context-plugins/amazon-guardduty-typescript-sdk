import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Organization = {
  /** The Autonomous System Number (ASN) of the internet provider of the remote IP address. */
  asn?: string;
  /** The organization that registered this ASN. */
  asnOrg?: string;
  /** The ISP information for the internet provider. */
  isp?: string;
  /** The name of the internet provider. */
  org?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationSchema: Schema<Organization> = s.object<Organization>(
  {
    asn: s.optional(s.string()),
    asnOrg: s.optional(s.string()),
    isp: s.optional(s.string()),
    org: s.optional(s.string()),
    _keysMap: {
      asn: "Asn",
      asnOrg: "AsnOrg",
      isp: "Isp",
      org: "Org",
    },
  },
  { additionalProperties: s.json() },
);
