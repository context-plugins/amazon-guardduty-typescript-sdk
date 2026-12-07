import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThreatIntelSetsResponse = {
  /** The IDs of the ThreatIntelSet resources. */
  threatIntelSetIds: string[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThreatIntelSetsResponseSchema: Schema<ListThreatIntelSetsResponse> =
  s.object<ListThreatIntelSetsResponse>(
    {
      threatIntelSetIds: s.array(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        threatIntelSetIds: "ThreatIntelSetIds",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
