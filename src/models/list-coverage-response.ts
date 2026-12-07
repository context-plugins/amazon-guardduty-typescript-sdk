import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageResourceSchema, type CoverageResource } from "./coverage-resource.js";

export type ListCoverageResponse = {
  /** A list of resources and their attributes providing cluster details. */
  resources: CoverageResource[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoverageResponseSchema: Schema<ListCoverageResponse> = s.object<ListCoverageResponse>(
  {
    resources: s.array(s.lazy(() => coverageResourceSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      resources: "Resources",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
