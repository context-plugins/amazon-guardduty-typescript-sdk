import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  highestSeverityThreatDetailsSchema,
  type HighestSeverityThreatDetails,
} from "./highest-severity-threat-details.js";
import { scannedItemCountSchema, type ScannedItemCount } from "./scanned-item-count.js";
import { threatDetectedByNameSchema, type ThreatDetectedByName } from "./threat-detected-by-name.js";
import {
  threatsDetectedItemCountSchema,
  type ThreatsDetectedItemCount,
} from "./threats-detected-item-count.js";

export type ScanDetections = {
  scannedItemCount?: ScannedItemCount;
  threatsDetectedItemCount?: ThreatsDetectedItemCount;
  highestSeverityThreatDetails?: HighestSeverityThreatDetails;
  threatDetectedByName?: ThreatDetectedByName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanDetectionsSchema: Schema<ScanDetections> = s.object<ScanDetections>(
  {
    scannedItemCount: s.optional(s.lazy(() => scannedItemCountSchema)),
    threatsDetectedItemCount: s.optional(s.lazy(() => threatsDetectedItemCountSchema)),
    highestSeverityThreatDetails: s.optional(s.lazy(() => highestSeverityThreatDetailsSchema)),
    threatDetectedByName: s.optional(s.lazy(() => threatDetectedByNameSchema)),
    _keysMap: {
      scannedItemCount: "ScannedItemCount",
      threatsDetectedItemCount: "ThreatsDetectedItemCount",
      highestSeverityThreatDetails: "HighestSeverityThreatDetails",
      threatDetectedByName: "ThreatDetectedByName",
    },
  },
  { additionalProperties: s.json() },
);
