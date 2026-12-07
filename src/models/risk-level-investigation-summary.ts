import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The assessed risk level of the investigated threat. */
export const RiskLevelInvestigationSummary = {
  Info: "Info",
  Low: "Low",
  Medium: "Medium",
  High: "High",
  Critical: "Critical",
} as const;
export type RiskLevelInvestigationSummary =
  | (typeof RiskLevelInvestigationSummary)[keyof typeof RiskLevelInvestigationSummary]
  | (string & {});

export const riskLevelInvestigationSummarySchema: EnumSchema<RiskLevelInvestigationSummary> =
  s.enumOf<RiskLevelInvestigationSummary>(RiskLevelInvestigationSummary);
