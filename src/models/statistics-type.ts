import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatisticsType = {
  CountByResourceType: "COUNT_BY_RESOURCE_TYPE",
  CountByCoverageStatus: "COUNT_BY_COVERAGE_STATUS",
} as const;
export type StatisticsType = (typeof StatisticsType)[keyof typeof StatisticsType] | (string & {});

export const statisticsTypeSchema: EnumSchema<StatisticsType> = s.enumOf<StatisticsType>(StatisticsType);
