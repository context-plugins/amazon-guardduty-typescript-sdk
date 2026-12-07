import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type DetectorFindingsGetRequest = {
  /** The IDs of the findings that you want to retrieve. */
  findingIds: string[];
  sortCriteria?: SortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsGetRequestSchema: Schema<DetectorFindingsGetRequest> =
  s.object<DetectorFindingsGetRequest>(
    {
      findingIds: s.array(s.string()),
      sortCriteria: s.optional(s.lazy(() => sortCriteriaSchema)),
      _keysMap: {
        findingIds: "FindingIds",
        sortCriteria: "SortCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
