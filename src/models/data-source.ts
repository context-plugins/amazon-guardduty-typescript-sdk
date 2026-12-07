import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data source that the rule analyzes. */
export const DataSource = {
  CloudTrailManagementEvent: "CloudTrailManagementEvent",
  RuntimeMonitoring: "RuntimeMonitoring",
} as const;
export type DataSource = (typeof DataSource)[keyof typeof DataSource] | (string & {});

export const dataSourceSchema: EnumSchema<DataSource> = s.enumOf<DataSource>(DataSource);
