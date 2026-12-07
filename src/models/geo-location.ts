import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GeoLocation = {
  /** The latitude information of the remote IP address. */
  lat?: number;
  /** The longitude information of the remote IP address. */
  lon?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoLocationSchema: Schema<GeoLocation> = s.object<GeoLocation>(
  {
    lat: s.optional(s.float64()),
    lon: s.optional(s.float64()),
    _keysMap: {
      lat: "Lat",
      lon: "Lon",
    },
  },
  { additionalProperties: s.json() },
);
