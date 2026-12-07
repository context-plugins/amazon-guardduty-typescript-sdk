import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrivateIpAddressDetails = {
  /** The private DNS name of the EC2 instance. */
  privateDnsName?: string;
  /** The private IP address of the EC2 instance. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateIpAddressDetailsSchema: Schema<PrivateIpAddressDetails> =
  s.object<PrivateIpAddressDetails>(
    {
      privateDnsName: s.optional(s.string()),
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        privateDnsName: "PrivateDnsName",
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
