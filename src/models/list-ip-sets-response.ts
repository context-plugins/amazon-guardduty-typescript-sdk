import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIpSetsResponse = {
  /** The IDs of the IPSet resources. */
  ipSetIds: string[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIpSetsResponseSchema: Schema<ListIpSetsResponse> = s.object<ListIpSetsResponse>(
  {
    ipSetIds: s.array(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      ipSetIds: "IpSetIds",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
