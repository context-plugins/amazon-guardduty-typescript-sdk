import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type City = {
  /** The city name of the remote IP address. */
  cityName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citySchema: Schema<City> = s.object<City>(
  {
    cityName: s.optional(s.string()),
    _keysMap: {
      cityName: "CityName",
    },
  },
  { additionalProperties: s.json() },
);
