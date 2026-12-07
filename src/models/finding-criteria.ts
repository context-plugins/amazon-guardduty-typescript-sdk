import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionAmazonGuardDutyDetectorApiSchema,
  type ConditionAmazonGuardDutyDetectorApi,
} from "./condition-amazon-guard-duty-detector-api.js";

export type FindingCriteria = {
  /**
   * Represents a map of finding properties that match specified conditions and values when querying
   * findings.
   */
  criterion?: Record<string, ConditionAmazonGuardDutyDetectorApi>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingCriteriaSchema: Schema<FindingCriteria> = s.object<FindingCriteria>(
  {
    criterion: s.optional(
      s.record(
        s.string(),
        s.lazy(() => conditionAmazonGuardDutyDetectorApiSchema),
      ),
    ),
    _keysMap: {
      criterion: "Criterion",
    },
  },
  { additionalProperties: s.json() },
);
