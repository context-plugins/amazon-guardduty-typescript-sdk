import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageCriteriaSchema, type UsageCriteria } from "./usage-criteria.js";
import { usageStatisticTypeSchema, type UsageStatisticType } from "./usage-statistic-type.js";

export type DetectorUsageStatisticsRequest = {
  /** The type of usage statistics to retrieve. */
  usageStatisticType: UsageStatisticType;
  usageCriteria: UsageCriteria;
  /**
   * The currency unit you would like to view your usage statistics in. Current valid values are
   * USD.
   */
  unit?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorUsageStatisticsRequestSchema: Schema<DetectorUsageStatisticsRequest> =
  s.object<DetectorUsageStatisticsRequest>(
    {
      usageStatisticType: usageStatisticTypeSchema,
      usageCriteria: usageCriteriaSchema,
      unit: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        usageStatisticType: "UsageStatisticType",
        usageCriteria: "UsageCriteria",
        unit: "Unit",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
