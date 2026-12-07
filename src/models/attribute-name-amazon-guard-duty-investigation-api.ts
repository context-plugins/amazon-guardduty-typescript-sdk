import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute by which to sort investigations. */
export const AttributeNameAmazonGuardDutyInvestigationApi = {
  StartTime: "START_TIME",
  EndTime: "END_TIME",
  Status: "STATUS",
  RiskLevel: "RISK_LEVEL",
  Confidence: "CONFIDENCE",
} as const;
export type AttributeNameAmazonGuardDutyInvestigationApi =
  | (typeof AttributeNameAmazonGuardDutyInvestigationApi)[keyof typeof AttributeNameAmazonGuardDutyInvestigationApi]
  | (string & {});

export const attributeNameAmazonGuardDutyInvestigationApiSchema: EnumSchema<AttributeNameAmazonGuardDutyInvestigationApi> =
  s.enumOf<AttributeNameAmazonGuardDutyInvestigationApi>(AttributeNameAmazonGuardDutyInvestigationApi);
