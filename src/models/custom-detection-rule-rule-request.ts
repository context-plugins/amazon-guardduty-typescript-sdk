import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectionRuleFilterSchema, type DetectionRuleFilter } from "./detection-rule-filter.js";

export type CustomDetectionRuleRuleRequest = {
  /**
   * The maximum number of results to return in a single page. Minimum value of 1, maximum value of
   * 100.
   */
  maxResults?: number;
  /**
   * A pagination token from a previous response. Use this token to retrieve the next page of
   * results.
   */
  nextToken?: string;
  /** A list of filter criteria to apply when listing custom detection rules. */
  filters?: DetectionRuleFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionRuleRuleRequestSchema: Schema<CustomDetectionRuleRuleRequest> =
  s.object<CustomDetectionRuleRuleRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => detectionRuleFilterSchema))),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
