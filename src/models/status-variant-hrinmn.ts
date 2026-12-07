import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the additional configuration. */
export const StatusVariantHrinmn = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusVariantHrinmn =
  | (typeof StatusVariantHrinmn)[keyof typeof StatusVariantHrinmn]
  | (string & {});

export const statusVariantHrinmnSchema: EnumSchema<StatusVariantHrinmn> =
  s.enumOf<StatusVariantHrinmn>(StatusVariantHrinmn);
