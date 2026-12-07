import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";
import { findingStatisticTypeSchema, type FindingStatisticType } from "./finding-statistic-type.js";
import { groupBySchema, type GroupBy } from "./group-by.js";
import {
  orderByDetectorFindingsStatisticsRequestSchema,
  type OrderByDetectorFindingsStatisticsRequest,
} from "./order-by-detector-findings-statistics-request.js";

export type DetectorFindingsStatisticsRequest = {
  /** The types of finding statistics to retrieve. */
  findingStatisticTypes?: FindingStatisticType[];
  findingCriteria?: FindingCriteria;
  /** Displays the findings statistics grouped by one of the listed valid values. */
  groupBy?: GroupBy;
  /**
   * Displays the sorted findings in the requested order. The default value of orderBy is DESC. You
   * can use this parameter only with the groupBy parameter.
   */
  orderBy?: OrderByDetectorFindingsStatisticsRequest;
  /**
   * The maximum number of results to be returned in the response. The default value is 25. You can
   * use this parameter only with the groupBy parameter.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsStatisticsRequestSchema: Schema<DetectorFindingsStatisticsRequest> =
  s.object<DetectorFindingsStatisticsRequest>(
    {
      findingStatisticTypes: s.optional(s.array(s.lazy(() => findingStatisticTypeSchema))),
      findingCriteria: s.optional(s.lazy(() => findingCriteriaSchema)),
      groupBy: s.optional(s.lazy(() => groupBySchema)),
      orderBy: s.optional(s.lazy(() => orderByDetectorFindingsStatisticsRequestSchema)),
      maxResults: s.optional(s.int()),
      _keysMap: {
        findingStatisticTypes: "FindingStatisticTypes",
        findingCriteria: "FindingCriteria",
        groupBy: "GroupBy",
        orderBy: "OrderBy",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
