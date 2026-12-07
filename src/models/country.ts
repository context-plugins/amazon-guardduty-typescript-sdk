import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Country = {
  /** The country code of the remote IP address. */
  countryCode?: string;
  /** The country name of the remote IP address. */
  countryName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countrySchema: Schema<Country> = s.object<Country>(
  {
    countryCode: s.optional(s.string()),
    countryName: s.optional(s.string()),
    _keysMap: {
      countryCode: "CountryCode",
      countryName: "CountryName",
    },
  },
  { additionalProperties: s.json() },
);
