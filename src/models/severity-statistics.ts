import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SeverityStatistics = {
  /** The timestamp at which a finding type for a specific severity was last generated. */
  lastGeneratedAt?: Date;
  /** The severity level associated with each finding type. */
  severity?: number;
  /** The total number of findings associated with this severity. */
  totalFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const severityStatisticsSchema: Schema<SeverityStatistics> = s.object<SeverityStatistics>(
  {
    lastGeneratedAt: s.optional(s.dateTime()),
    severity: s.optional(s.float64()),
    totalFindings: s.optional(s.int()),
    _keysMap: {
      lastGeneratedAt: "LastGeneratedAt",
      severity: "Severity",
      totalFindings: "TotalFindings",
    },
  },
  { additionalProperties: s.json() },
);
