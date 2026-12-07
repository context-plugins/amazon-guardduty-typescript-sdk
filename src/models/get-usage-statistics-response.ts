import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageStatisticsSchema, type UsageStatistics } from "./usage-statistics.js";

export type GetUsageStatisticsResponse = {
  usageStatistics?: UsageStatistics;
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsageStatisticsResponseSchema: Schema<GetUsageStatisticsResponse> =
  s.object<GetUsageStatisticsResponse>(
    {
      usageStatistics: s.optional(s.lazy(() => usageStatisticsSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        usageStatistics: "UsageStatistics",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
