import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageFilterCriteriaSchema, type CoverageFilterCriteria } from "./coverage-filter-criteria.js";
import { statisticsTypeSchema, type StatisticsType } from "./statistics-type.js";

export type DetectorCoverageStatisticsRequest = {
  filterCriteria?: CoverageFilterCriteria;
  /** Represents the statistics type used to aggregate the coverage details. */
  statisticsType: StatisticsType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorCoverageStatisticsRequestSchema: Schema<DetectorCoverageStatisticsRequest> =
  s.object<DetectorCoverageStatisticsRequest>(
    {
      filterCriteria: s.optional(s.lazy(() => coverageFilterCriteriaSchema)),
      statisticsType: s.array(s.lazy(() => statisticsTypeSchema)),
      _keysMap: {
        filterCriteria: "FilterCriteria",
        statisticsType: "StatisticsType",
      },
    },
    { additionalProperties: s.json() },
  );
