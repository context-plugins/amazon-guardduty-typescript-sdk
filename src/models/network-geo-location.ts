import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkGeoLocation = {
  /** The name of the city. */
  city: string;
  /** The name of the country. */
  country: string;
  /** The latitude information of the endpoint location. */
  latitude: number;
  /** The longitude information of the endpoint location. */
  longitude: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkGeoLocationSchema: Schema<NetworkGeoLocation> = s.object<NetworkGeoLocation>(
  {
    city: s.string(),
    country: s.string(),
    latitude: s.float64(),
    longitude: s.float64(),
    _keysMap: {
      city: "City",
      country: "Country",
      latitude: "Latitude",
      longitude: "Longitude",
    },
  },
  { additionalProperties: s.json() },
);
