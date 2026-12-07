import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DateStatistics = {
  /**
   * The timestamp when the total findings count is observed. For example, Date would look like
   * "2024-09-05T17:00:00-07:00" whereas LastGeneratedAt would look like 2024-09-05T17:12:29-07:00".
   */
  date?: Date;
  /** The timestamp at which the last finding in the findings count, was generated. */
  lastGeneratedAt?: Date;
  /** The severity of the findings generated on each date. */
  severity?: number;
  /** The total number of findings that were generated per severity level on each date. */
  totalFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateStatisticsSchema: Schema<DateStatistics> = s.object<DateStatistics>(
  {
    date: s.optional(s.dateTime()),
    lastGeneratedAt: s.optional(s.dateTime()),
    severity: s.optional(s.float64()),
    totalFindings: s.optional(s.int()),
    _keysMap: {
      date: "Date",
      lastGeneratedAt: "LastGeneratedAt",
      severity: "Severity",
      totalFindings: "TotalFindings",
    },
  },
  { additionalProperties: s.json() },
);
