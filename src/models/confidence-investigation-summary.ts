import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The confidence level of the investigation's assessment. */
export const ConfidenceInvestigationSummary = {
  Unknown: "Unknown",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type ConfidenceInvestigationSummary =
  | (typeof ConfidenceInvestigationSummary)[keyof typeof ConfidenceInvestigationSummary]
  | (string & {});

export const confidenceInvestigationSummarySchema: EnumSchema<ConfidenceInvestigationSummary> =
  s.enumOf<ConfidenceInvestigationSummary>(ConfidenceInvestigationSummary);
