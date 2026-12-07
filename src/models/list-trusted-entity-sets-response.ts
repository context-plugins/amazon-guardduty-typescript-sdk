import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTrustedEntitySetsResponse = {
  /** The IDs of the trusted entity set resources. */
  trustedEntitySetIds: string[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrustedEntitySetsResponseSchema: Schema<ListTrustedEntitySetsResponse> =
  s.object<ListTrustedEntitySetsResponse>(
    {
      trustedEntitySetIds: s.array(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trustedEntitySetIds: "TrustedEntitySetIds",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
