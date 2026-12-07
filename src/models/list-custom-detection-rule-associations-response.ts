import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationSummarySchema, type AssociationSummary } from "./association-summary.js";

export type ListCustomDetectionRuleAssociationsResponse = {
  /** A list of custom detection rule association summaries. */
  ruleAssociations: AssociationSummary[];
  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomDetectionRuleAssociationsResponseSchema: Schema<ListCustomDetectionRuleAssociationsResponse> =
  s.object<ListCustomDetectionRuleAssociationsResponse>(
    {
      ruleAssociations: s.array(s.lazy(() => associationSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ruleAssociations: "RuleAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
