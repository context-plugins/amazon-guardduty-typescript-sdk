import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanThreatNameSchema, type ScanThreatName } from "./scan-threat-name.js";

export type ThreatDetectedByName = {
  /** Total number of infected files identified. */
  itemCount?: number;
  /** Total number of unique threats by name identified, as part of the malware scan. */
  uniqueThreatNameCount?: number;
  /**
   * Flag to determine if the finding contains every single infected file-path and/or every threat.
   */
  shortened?: boolean;
  /** List of identified threats with details, organized by threat name. */
  threatNames?: ScanThreatName[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const threatDetectedByNameSchema: Schema<ThreatDetectedByName> = s.object<ThreatDetectedByName>(
  {
    itemCount: s.optional(s.int()),
    uniqueThreatNameCount: s.optional(s.int()),
    shortened: s.optional(s.boolean()),
    threatNames: s.optional(s.array(s.lazy(() => scanThreatNameSchema))),
    _keysMap: {
      itemCount: "ItemCount",
      uniqueThreatNameCount: "UniqueThreatNameCount",
      shortened: "Shortened",
      threatNames: "ThreatNames",
    },
  },
  { additionalProperties: s.json() },
);
