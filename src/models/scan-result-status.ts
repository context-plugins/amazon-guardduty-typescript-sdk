import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status indicating whether threats were found for a completed scan. */
export const ScanResultStatus = {
  NoThreatsFound: "NO_THREATS_FOUND",
  ThreatsFound: "THREATS_FOUND",
} as const;
export type ScanResultStatus = (typeof ScanResultStatus)[keyof typeof ScanResultStatus] | (string & {});

export const scanResultStatusSchema: EnumSchema<ScanResultStatus> =
  s.enumOf<ScanResultStatus>(ScanResultStatus);
