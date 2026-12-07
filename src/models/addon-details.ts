import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddonDetails = {
  /** Version of the installed EKS add-on. */
  addonVersion?: string;
  /** Status of the installed EKS add-on. */
  addonStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addonDetailsSchema: Schema<AddonDetails> = s.object<AddonDetails>(
  {
    addonVersion: s.optional(s.string()),
    addonStatus: s.optional(s.string()),
    _keysMap: {
      addonVersion: "AddonVersion",
      addonStatus: "AddonStatus",
    },
  },
  { additionalProperties: s.json() },
);
