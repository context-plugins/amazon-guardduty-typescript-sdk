import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageStatisticsSchema, type CoverageStatistics } from "./coverage-statistics.js";

export type GetCoverageStatisticsResponse = {
  coverageStatistics?: CoverageStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoverageStatisticsResponseSchema: Schema<GetCoverageStatisticsResponse> =
  s.object<GetCoverageStatisticsResponse>(
    {
      coverageStatistics: s.optional(s.lazy(() => coverageStatisticsSchema)),
      _keysMap: {
        coverageStatistics: "CoverageStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
