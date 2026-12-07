import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enum value representing possible scan properties to match with given scan entries. */
export const CriterionKeyFilterCriterion = {
  Ec2InstanceArn: "EC2_INSTANCE_ARN",
  ScanId: "SCAN_ID",
  AccountId: "ACCOUNT_ID",
  GuarddutyFindingId: "GUARDDUTY_FINDING_ID",
  ScanStartTime: "SCAN_START_TIME",
  ScanStatus: "SCAN_STATUS",
  ScanType: "SCAN_TYPE",
} as const;
export type CriterionKeyFilterCriterion =
  | (typeof CriterionKeyFilterCriterion)[keyof typeof CriterionKeyFilterCriterion]
  | (string & {});

export const criterionKeyFilterCriterionSchema: EnumSchema<CriterionKeyFilterCriterion> =
  s.enumOf<CriterionKeyFilterCriterion>(CriterionKeyFilterCriterion);
