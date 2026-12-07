import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAdditionalInfo = {
  /** This field specifies the value of the additional information. */
  value?: string;
  /** Describes the type of the additional information. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAdditionalInfoSchema: Schema<ServiceAdditionalInfo> = s.object<ServiceAdditionalInfo>(
  {
    value: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      value: "Value",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
