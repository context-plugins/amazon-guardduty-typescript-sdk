import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes whether scanning EBS volumes is enabled as a data source. */
export const StatusEbsVolumesResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusEbsVolumesResult =
  | (typeof StatusEbsVolumesResult)[keyof typeof StatusEbsVolumesResult]
  | (string & {});

export const statusEbsVolumesResultSchema: EnumSchema<StatusEbsVolumesResult> =
  s.enumOf<StatusEbsVolumesResult>(StatusEbsVolumesResult);
