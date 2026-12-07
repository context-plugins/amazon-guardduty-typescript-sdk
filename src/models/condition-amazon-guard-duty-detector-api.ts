import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConditionAmazonGuardDutyDetectorApi = {
  /**
   * Represents the equal condition to be applied to a single field when querying for findings. Max
   * values: 50
   */
  eq?: string[];
  /**
   * Represents the not equal condition to be applied to a single field when querying for findings.
   * Max values: 50
   */
  neq?: string[];
  /**
   * Represents a greater than condition to be applied to a single field when querying for findings.
   */
  gt?: number;
  /**
   * Represents a greater than or equal condition to be applied to a single field when querying for
   * findings.
   */
  gte?: number;
  /**
   * Represents a less than condition to be applied to a single field when querying for findings.
   */
  lt?: number;
  /**
   * Represents a less than or equal condition to be applied to a single field when querying for
   * findings.
   */
  lte?: number;
  /**
   * Represents an equal condition to be applied to a single field when querying for findings. Max
   * values: 50
   */
  equals?: string[];
  /**
   * Represents a not equal condition to be applied to a single field when querying for findings.
   * Max values: 50
   */
  notEquals?: string[];
  /**
   * Represents a greater than condition to be applied to a single field when querying for findings.
   */
  greaterThan?: number;
  /**
   * Represents a greater than or equal condition to be applied to a single field when querying for
   * findings.
   */
  greaterThanOrEqual?: number;
  /**
   * Represents a less than condition to be applied to a single field when querying for findings.
   */
  lessThan?: number;
  /**
   * Represents a less than or equal condition to be applied to a single field when querying for
   * findings.
   */
  lessThanOrEqual?: number;
  /**
   * Represents the match condition to be applied to a single field when querying for findings. The
   * matches condition is available only for create-filter and update-filter APIs.
   */
  matches?: string[];
  /**
   * Represents the not match condition to be applied to a single field when querying for findings.
   * The not-matches condition is available only for create-filter and update-filter APIs.
   */
  notMatches?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionAmazonGuardDutyDetectorApiSchema: Schema<ConditionAmazonGuardDutyDetectorApi> =
  s.object<ConditionAmazonGuardDutyDetectorApi>(
    {
      eq: s.optional(s.array(s.string())),
      neq: s.optional(s.array(s.string())),
      gt: s.optional(s.int()),
      gte: s.optional(s.int()),
      lt: s.optional(s.int()),
      lte: s.optional(s.int()),
      equals: s.optional(s.array(s.string())),
      notEquals: s.optional(s.array(s.string())),
      greaterThan: s.optional(s.int()),
      greaterThanOrEqual: s.optional(s.int()),
      lessThan: s.optional(s.int()),
      lessThanOrEqual: s.optional(s.int()),
      matches: s.optional(s.array(s.string())),
      notMatches: s.optional(s.array(s.string())),
      _keysMap: {
        eq: "Eq",
        neq: "Neq",
        gt: "Gt",
        gte: "Gte",
        lt: "Lt",
        lte: "Lte",
        equals: "Equals",
        notEquals: "NotEquals",
        greaterThan: "GreaterThan",
        greaterThanOrEqual: "GreaterThanOrEqual",
        lessThan: "LessThan",
        lessThanOrEqual: "LessThanOrEqual",
        matches: "Matches",
        notMatches: "NotMatches",
      },
    },
    { additionalProperties: s.json() },
  );
