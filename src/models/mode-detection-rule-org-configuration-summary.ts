import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The rule execution mode. */
export const ModeDetectionRuleOrgConfigurationSummary = {
  Live: "LIVE",
  DryRun: "DRY_RUN",
} as const;
export type ModeDetectionRuleOrgConfigurationSummary =
  | (typeof ModeDetectionRuleOrgConfigurationSummary)[keyof typeof ModeDetectionRuleOrgConfigurationSummary]
  | (string & {});

export const modeDetectionRuleOrgConfigurationSummarySchema: EnumSchema<ModeDetectionRuleOrgConfigurationSummary> =
  s.enumOf<ModeDetectionRuleOrgConfigurationSummary>(ModeDetectionRuleOrgConfigurationSummary);
