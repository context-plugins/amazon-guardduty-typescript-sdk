import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocalIpDetails = {
  /** The IPv4 local address of the connection. */
  ipAddressV4?: string;
  /** The IPv6 local address of the connection. */
  ipAddressV6?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localIpDetailsSchema: Schema<LocalIpDetails> = s.object<LocalIpDetails>(
  {
    ipAddressV4: s.optional(s.string()),
    ipAddressV6: s.optional(s.string()),
    _keysMap: {
      ipAddressV4: "IpAddressV4",
      ipAddressV6: "IpAddressV6",
    },
  },
  { additionalProperties: s.json() },
);
