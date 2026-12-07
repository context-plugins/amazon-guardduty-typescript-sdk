import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the malware scan. */
export const ScanCategory = {
  FullScan: "FULL_SCAN",
  IncrementalScan: "INCREMENTAL_SCAN",
} as const;
export type ScanCategory = (typeof ScanCategory)[keyof typeof ScanCategory] | (string & {});

export const scanCategorySchema: EnumSchema<ScanCategory> = s.enumOf<ScanCategory>(ScanCategory);
