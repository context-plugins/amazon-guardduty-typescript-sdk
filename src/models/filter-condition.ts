import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterCondition = {
  /**
   * Represents an equal condition to be applied to a single field when querying for scan entries.
   */
  equalsValue?: string;
  /**
   * Represents a greater than condition to be applied to a single field when querying for scan
   * entries.
   */
  greaterThan?: number;
  /**
   * Represents a less than condition to be applied to a single field when querying for scan
   * entries.
   */
  lessThan?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterConditionSchema: Schema<FilterCondition> = s.object<FilterCondition>(
  {
    equalsValue: s.optional(s.string()),
    greaterThan: s.optional(s.int()),
    lessThan: s.optional(s.int()),
    _keysMap: {
      equalsValue: "EqualsValue",
      greaterThan: "GreaterThan",
      lessThan: "LessThan",
    },
  },
  { additionalProperties: s.json() },
);
