import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageFilterCriterionSchema, type CoverageFilterCriterion } from "./coverage-filter-criterion.js";

export type CoverageFilterCriteria = {
  /** Represents a condition that when matched will be added to the response of the operation. */
  filterCriterion?: CoverageFilterCriterion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageFilterCriteriaSchema: Schema<CoverageFilterCriteria> = s.object<CoverageFilterCriteria>(
  {
    filterCriterion: s.optional(s.array(s.lazy(() => coverageFilterCriterionSchema))),
    _keysMap: {
      filterCriterion: "FilterCriterion",
    },
  },
  { additionalProperties: s.json() },
);
