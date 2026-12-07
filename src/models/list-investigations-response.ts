import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investigationSummarySchema, type InvestigationSummary } from "./investigation-summary.js";

export type ListInvestigationsResponse = {
  /** A list of investigation summaries associated with the specified detector. */
  investigations: InvestigationSummary[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvestigationsResponseSchema: Schema<ListInvestigationsResponse> =
  s.object<ListInvestigationsResponse>(
    {
      investigations: s.array(s.lazy(() => investigationSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        investigations: "Investigations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
