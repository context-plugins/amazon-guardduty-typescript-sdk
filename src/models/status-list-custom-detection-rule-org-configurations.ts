import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListCustomDetectionRuleOrgConfigurations = {
  Active: "ACTIVE",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type StatusListCustomDetectionRuleOrgConfigurations =
  | (typeof StatusListCustomDetectionRuleOrgConfigurations)[keyof typeof StatusListCustomDetectionRuleOrgConfigurations]
  | (string & {});

export const statusListCustomDetectionRuleOrgConfigurationsSchema: EnumSchema<StatusListCustomDetectionRuleOrgConfigurations> =
  s.enumOf<StatusListCustomDetectionRuleOrgConfigurations>(StatusListCustomDetectionRuleOrgConfigurations);
