import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the investigation. Possible values are RUNNING, COMPLETED, and FAILED. */
export const StatusAmazonGuardDutyInvestigationApi = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAmazonGuardDutyInvestigationApi =
  | (typeof StatusAmazonGuardDutyInvestigationApi)[keyof typeof StatusAmazonGuardDutyInvestigationApi]
  | (string & {});

export const statusAmazonGuardDutyInvestigationApiSchema: EnumSchema<StatusAmazonGuardDutyInvestigationApi> =
  s.enumOf<StatusAmazonGuardDutyInvestigationApi>(StatusAmazonGuardDutyInvestigationApi);
