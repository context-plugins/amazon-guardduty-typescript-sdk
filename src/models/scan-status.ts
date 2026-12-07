import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enum value representing possible scan statuses. */
export const ScanStatus = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type ScanStatus = (typeof ScanStatus)[keyof typeof ScanStatus] | (string & {});

export const scanStatusSchema: EnumSchema<ScanStatus> = s.enumOf<ScanStatus>(ScanStatus);
