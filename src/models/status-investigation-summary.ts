import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the investigation. */
export const StatusInvestigationSummary = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusInvestigationSummary =
  | (typeof StatusInvestigationSummary)[keyof typeof StatusInvestigationSummary]
  | (string & {});

export const statusInvestigationSummarySchema: EnumSchema<StatusInvestigationSummary> =
  s.enumOf<StatusInvestigationSummary>(StatusInvestigationSummary);
