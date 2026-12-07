import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type DetectorFindingsRequest = {
  findingCriteria?: FindingCriteria;
  sortCriteria?: SortCriteria;
  /**
   * You can use this parameter to indicate the maximum number of items you want in the response.
   * The default value is 50. The maximum value is 50.
   */
  maxResults?: number;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the list action. For subsequent calls to the action, fill nextToken in the
   * request with the value of NextToken from the previous response to continue listing data.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsRequestSchema: Schema<DetectorFindingsRequest> =
  s.object<DetectorFindingsRequest>(
    {
      findingCriteria: s.optional(s.lazy(() => findingCriteriaSchema)),
      sortCriteria: s.optional(s.lazy(() => sortCriteriaSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        findingCriteria: "FindingCriteria",
        sortCriteria: "SortCriteria",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
