import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The confidence level of the investigation's assessment. Possible values are Unknown, Low, Medium,
 * and High.
 */
export const ConfidenceAmazonGuardDutyInvestigationApi = {
  Unknown: "Unknown",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type ConfidenceAmazonGuardDutyInvestigationApi =
  | (typeof ConfidenceAmazonGuardDutyInvestigationApi)[keyof typeof ConfidenceAmazonGuardDutyInvestigationApi]
  | (string & {});

export const confidenceAmazonGuardDutyInvestigationApiSchema: EnumSchema<ConfidenceAmazonGuardDutyInvestigationApi> =
  s.enumOf<ConfidenceAmazonGuardDutyInvestigationApi>(ConfidenceAmazonGuardDutyInvestigationApi);
