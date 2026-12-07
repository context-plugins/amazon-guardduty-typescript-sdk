import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citySchema, type City } from "./city.js";
import { countrySchema, type Country } from "./country.js";
import { geoLocationSchema, type GeoLocation } from "./geo-location.js";
import { organizationSchema, type Organization } from "./organization.js";

export type RemoteIpDetails = {
  city?: City;
  country?: Country;
  geoLocation?: GeoLocation;
  /** The IPv4 remote address of the connection. */
  ipAddressV4?: string;
  /** The IPv6 remote address of the connection. */
  ipAddressV6?: string;
  organization?: Organization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remoteIpDetailsSchema: Schema<RemoteIpDetails> = s.object<RemoteIpDetails>(
  {
    city: s.optional(s.lazy(() => citySchema)),
    country: s.optional(s.lazy(() => countrySchema)),
    geoLocation: s.optional(s.lazy(() => geoLocationSchema)),
    ipAddressV4: s.optional(s.string()),
    ipAddressV6: s.optional(s.string()),
    organization: s.optional(s.lazy(() => organizationSchema)),
    _keysMap: {
      city: "City",
      country: "Country",
      geoLocation: "GeoLocation",
      ipAddressV4: "IpAddressV4",
      ipAddressV6: "IpAddressV6",
      organization: "Organization",
    },
  },
  { additionalProperties: s.json() },
);
