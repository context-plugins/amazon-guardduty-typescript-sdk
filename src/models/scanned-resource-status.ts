import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the scanned resource. */
export const ScannedResourceStatus = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  CompletedWithIssues: "COMPLETED_WITH_ISSUES",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type ScannedResourceStatus =
  | (typeof ScannedResourceStatus)[keyof typeof ScannedResourceStatus]
  | (string & {});

export const scannedResourceStatusSchema: EnumSchema<ScannedResourceStatus> =
  s.enumOf<ScannedResourceStatus>(ScannedResourceStatus);
