import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountStatisticsSchema, type AccountStatistics } from "./account-statistics.js";
import { dateStatisticsSchema, type DateStatistics } from "./date-statistics.js";
import { findingTypeStatisticsSchema, type FindingTypeStatistics } from "./finding-type-statistics.js";
import { resourceStatisticsSchema, type ResourceStatistics } from "./resource-statistics.js";
import { severityStatisticsSchema, type SeverityStatistics } from "./severity-statistics.js";

export type FindingStatistics = {
  /** Represents a list of map of severity to count statistics for a set of findings. */
  countBySeverity?: Record<string, number>;
  /** Represents a list of map of accounts with a findings count associated with each account. */
  groupedByAccount?: AccountStatistics[];
  /**
   * Represents a list of map of dates with a count of total findings generated on each date per
   * severity level.
   */
  groupedByDate?: DateStatistics[];
  /**
   * Represents a list of map of finding types with a count of total findings generated for each
   * type. Based on the orderBy parameter, this request returns either the most occurring finding
   * types or the least occurring finding types. If the orderBy parameter is ASC, this will
   * represent the least occurring finding types in your account; otherwise, this will represent the
   * most occurring finding types. The default value of orderBy is DESC.
   */
  groupedByFindingType?: FindingTypeStatistics[];
  /** Represents a list of map of top resources with a count of total findings. */
  groupedByResource?: ResourceStatistics[];
  /** Represents a list of map of total findings for each severity level. */
  groupedBySeverity?: SeverityStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingStatisticsSchema: Schema<FindingStatistics> = s.object<FindingStatistics>(
  {
    countBySeverity: s.optional(s.record(s.string(), s.int())),
    groupedByAccount: s.optional(s.array(s.lazy(() => accountStatisticsSchema))),
    groupedByDate: s.optional(s.array(s.lazy(() => dateStatisticsSchema))),
    groupedByFindingType: s.optional(s.array(s.lazy(() => findingTypeStatisticsSchema))),
    groupedByResource: s.optional(s.array(s.lazy(() => resourceStatisticsSchema))),
    groupedBySeverity: s.optional(s.array(s.lazy(() => severityStatisticsSchema))),
    _keysMap: {
      countBySeverity: "CountBySeverity",
      groupedByAccount: "GroupedByAccount",
      groupedByDate: "GroupedByDate",
      groupedByFindingType: "GroupedByFindingType",
      groupedByResource: "GroupedByResource",
      groupedBySeverity: "GroupedBySeverity",
    },
  },
  { additionalProperties: s.json() },
);
