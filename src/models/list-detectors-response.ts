import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDetectorsResponse = {
  /** A list of detector IDs. */
  detectorIds: string[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDetectorsResponseSchema: Schema<ListDetectorsResponse> = s.object<ListDetectorsResponse>(
  {
    detectorIds: s.array(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      detectorIds: "DetectorIds",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
