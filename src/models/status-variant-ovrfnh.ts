import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the feature. */
export const StatusVariantOvrfnh = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantOvrfnh =
  | (typeof StatusVariantOvrfnh)[keyof typeof StatusVariantOvrfnh]
  | (string & {});

export const statusVariantOvrfnhSchema: EnumSchema<StatusVariantOvrfnh> =
  s.enumOf<StatusVariantOvrfnh>(StatusVariantOvrfnh);
