import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes whether CloudTrail is enabled as a data source for the detector. */
export const StatusAmazonGuardDutyDetectorApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusAmazonGuardDutyDetectorApi =
  | (typeof StatusAmazonGuardDutyDetectorApi)[keyof typeof StatusAmazonGuardDutyDetectorApi]
  | (string & {});

export const statusAmazonGuardDutyDetectorApiSchema: EnumSchema<StatusAmazonGuardDutyDetectorApi> =
  s.enumOf<StatusAmazonGuardDutyDetectorApi>(StatusAmazonGuardDutyDetectorApi);
