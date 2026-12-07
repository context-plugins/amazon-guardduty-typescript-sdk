import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the scan type that invoked the malware scan. */
export const ScanType = {
  GuarddutyInitiated: "GUARDDUTY_INITIATED",
  OnDemand: "ON_DEMAND",
} as const;
export type ScanType = (typeof ScanType)[keyof typeof ScanType] | (string & {});

export const scanTypeSchema: EnumSchema<ScanType> = s.enumOf<ScanType>(ScanType);
