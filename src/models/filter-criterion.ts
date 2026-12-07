import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  criterionKeyFilterCriterionSchema,
  type CriterionKeyFilterCriterion,
} from "./criterion-key-filter-criterion.js";
import { filterConditionSchema, type FilterCondition } from "./filter-condition.js";

export type FilterCriterion = {
  /** An enum value representing possible scan properties to match with given scan entries. */
  criterionKey?: CriterionKeyFilterCriterion;
  filterCondition?: FilterCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterCriterionSchema: Schema<FilterCriterion> = s.object<FilterCriterion>(
  {
    criterionKey: s.optional(s.lazy(() => criterionKeyFilterCriterionSchema)),
    filterCondition: s.optional(s.lazy(() => filterConditionSchema)),
    _keysMap: {
      criterionKey: "CriterionKey",
      filterCondition: "FilterCondition",
    },
  },
  { additionalProperties: s.json() },
);
