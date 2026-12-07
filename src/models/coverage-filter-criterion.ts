import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageFilterConditionSchema, type CoverageFilterCondition } from "./coverage-filter-condition.js";
import { criterionKeySchema, type CriterionKey } from "./criterion-key.js";

export type CoverageFilterCriterion = {
  /**
   * An enum value representing possible filter fields. Replace the enum value CLUSTER_NAME with
   * EKS_CLUSTER_NAME. CLUSTER_NAME has been deprecated.
   */
  criterionKey?: CriterionKey;
  filterCondition?: CoverageFilterCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageFilterCriterionSchema: Schema<CoverageFilterCriterion> =
  s.object<CoverageFilterCriterion>(
    {
      criterionKey: s.optional(s.lazy(() => criterionKeySchema)),
      filterCondition: s.optional(s.lazy(() => coverageFilterConditionSchema)),
      _keysMap: {
        criterionKey: "CriterionKey",
        filterCondition: "FilterCondition",
      },
    },
    { additionalProperties: s.json() },
  );
