import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the status of the feature that is enabled for the detector. */
export const StatusVariantTlulrd = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantTlulrd =
  | (typeof StatusVariantTlulrd)[keyof typeof StatusVariantTlulrd]
  | (string & {});

export const statusVariantTlulrdSchema: EnumSchema<StatusVariantTlulrd> =
  s.enumOf<StatusVariantTlulrd>(StatusVariantTlulrd);
