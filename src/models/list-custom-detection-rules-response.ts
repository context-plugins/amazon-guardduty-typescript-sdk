import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSummarySchema, type RuleSummary } from "./rule-summary.js";

export type ListCustomDetectionRulesResponse = {
  /** A list of custom detection rule summaries. */
  rules: RuleSummary[];
  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomDetectionRulesResponseSchema: Schema<ListCustomDetectionRulesResponse> =
  s.object<ListCustomDetectionRulesResponse>(
    {
      rules: s.array(s.lazy(() => ruleSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        rules: "Rules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
