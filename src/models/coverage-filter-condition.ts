import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageFilterCondition = {
  /**
   * Represents an equal condition that is applied to a single field while retrieving the coverage
   * details.
   */
  equals?: string[];
  /**
   * Represents a not equal condition that is applied to a single field while retrieving the
   * coverage details.
   */
  notEquals?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageFilterConditionSchema: Schema<CoverageFilterCondition> =
  s.object<CoverageFilterCondition>(
    {
      equals: s.optional(s.array(s.string())),
      notEquals: s.optional(s.array(s.string())),
      _keysMap: {
        equals: "Equals",
        notEquals: "NotEquals",
      },
    },
    { additionalProperties: s.json() },
  );
