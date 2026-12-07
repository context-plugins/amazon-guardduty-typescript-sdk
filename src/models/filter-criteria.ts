import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriterionSchema, type FilterCriterion } from "./filter-criterion.js";

export type FilterCriteria = {
  /** Represents a condition that when matched will be added to the response of the operation. */
  filterCriterion?: FilterCriterion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterCriteriaSchema: Schema<FilterCriteria> = s.object<FilterCriteria>(
  {
    filterCriterion: s.optional(s.array(s.lazy(() => filterCriterionSchema))),
    _keysMap: {
      filterCriterion: "FilterCriterion",
    },
  },
  { additionalProperties: s.json() },
);
