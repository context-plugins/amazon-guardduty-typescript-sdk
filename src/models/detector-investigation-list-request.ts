import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  investigationSortCriteriaSchema,
  type InvestigationSortCriteria,
} from "./investigation-sort-criteria.js";

export type DetectorInvestigationListRequest = {
  sortCriteria?: InvestigationSortCriteria;
  /**
   * You can use this parameter to indicate the maximum number of items you want in the response.
   * The default value is 50.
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

export const detectorInvestigationListRequestSchema: Schema<DetectorInvestigationListRequest> =
  s.object<DetectorInvestigationListRequest>(
    {
      sortCriteria: s.optional(s.lazy(() => investigationSortCriteriaSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        sortCriteria: "SortCriteria",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
