import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configuration status. */
export const StatusDetectionRuleOrgConfigurationSummary = {
  Active: "ACTIVE",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type StatusDetectionRuleOrgConfigurationSummary =
  | (typeof StatusDetectionRuleOrgConfigurationSummary)[keyof typeof StatusDetectionRuleOrgConfigurationSummary]
  | (string & {});

export const statusDetectionRuleOrgConfigurationSummarySchema: EnumSchema<StatusDetectionRuleOrgConfigurationSummary> =
  s.enumOf<StatusDetectionRuleOrgConfigurationSummary>(StatusDetectionRuleOrgConfigurationSummary);
