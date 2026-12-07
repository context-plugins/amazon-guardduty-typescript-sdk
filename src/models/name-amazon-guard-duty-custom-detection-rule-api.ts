import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the field to filter by. */
export const NameAmazonGuardDutyCustomDetectionRuleApi = {
  Name: "name",
  Description: "description",
  DataSource: "dataSource",
  Severity: "severity",
  Tactic: "tactic",
  Technique: "technique",
  Service: "service",
} as const;
export type NameAmazonGuardDutyCustomDetectionRuleApi =
  | (typeof NameAmazonGuardDutyCustomDetectionRuleApi)[keyof typeof NameAmazonGuardDutyCustomDetectionRuleApi]
  | (string & {});

export const nameAmazonGuardDutyCustomDetectionRuleApiSchema: EnumSchema<NameAmazonGuardDutyCustomDetectionRuleApi> =
  s.enumOf<NameAmazonGuardDutyCustomDetectionRuleApi>(NameAmazonGuardDutyCustomDetectionRuleApi);
