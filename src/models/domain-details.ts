import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainDetails = {
  /** The domain information for the Amazon Web Services API call. */
  domain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainDetailsSchema: Schema<DomainDetails> = s.object<DomainDetails>(
  {
    domain: s.optional(s.string()),
    _keysMap: {
      domain: "Domain",
    },
  },
  { additionalProperties: s.json() },
);
