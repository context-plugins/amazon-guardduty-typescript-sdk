import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HighestSeverityThreatDetails = {
  /** Severity level of the highest severity threat detected. */
  severity?: string;
  /** Threat name of the highest severity threat detected as part of the malware scan. */
  threatName?: string;
  /** Total number of infected files with the highest severity threat detected. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const highestSeverityThreatDetailsSchema: Schema<HighestSeverityThreatDetails> =
  s.object<HighestSeverityThreatDetails>(
    {
      severity: s.optional(s.string()),
      threatName: s.optional(s.string()),
      count: s.optional(s.int()),
      _keysMap: {
        severity: "Severity",
        threatName: "ThreatName",
        count: "Count",
      },
    },
    { additionalProperties: s.json() },
  );
