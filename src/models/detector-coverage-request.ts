import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageFilterCriteriaSchema, type CoverageFilterCriteria } from "./coverage-filter-criteria.js";
import { coverageSortCriteriaSchema, type CoverageSortCriteria } from "./coverage-sort-criteria.js";

export type DetectorCoverageRequest = {
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** The maximum number of results to return in the response. */
  maxResults?: number;
  filterCriteria?: CoverageFilterCriteria;
  sortCriteria?: CoverageSortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorCoverageRequestSchema: Schema<DetectorCoverageRequest> =
  s.object<DetectorCoverageRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filterCriteria: s.optional(s.lazy(() => coverageFilterCriteriaSchema)),
      sortCriteria: s.optional(s.lazy(() => coverageSortCriteriaSchema)),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filterCriteria: "FilterCriteria",
        sortCriteria: "SortCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
