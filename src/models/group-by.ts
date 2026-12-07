import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Displays the findings statistics grouped by one of the listed valid values. */
export const GroupBy = {
  Account: "ACCOUNT",
  Date: "DATE",
  FindingType: "FINDING_TYPE",
  Resource: "RESOURCE",
  Severity: "SEVERITY",
} as const;
export type GroupBy = (typeof GroupBy)[keyof typeof GroupBy] | (string & {});

export const groupBySchema: EnumSchema<GroupBy> = s.enumOf<GroupBy>(GroupBy);
