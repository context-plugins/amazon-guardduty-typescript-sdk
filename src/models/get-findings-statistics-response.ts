import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingStatisticsSchema, type FindingStatistics } from "./finding-statistics.js";

export type GetFindingsStatisticsResponse = {
  findingStatistics: FindingStatistics;
  /**
   * The pagination parameter to be used on the next list operation to retrieve more items. This
   * parameter is currently not supported.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsStatisticsResponseSchema: Schema<GetFindingsStatisticsResponse> =
  s.object<GetFindingsStatisticsResponse>(
    {
      findingStatistics: findingStatisticsSchema,
      nextToken: s.optional(s.string()),
      _keysMap: {
        findingStatistics: "FindingStatistics",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
