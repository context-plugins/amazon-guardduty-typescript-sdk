import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type EbsVolumeDetails = {
  /** List of EBS volumes that were scanned. */
  scannedVolumeDetails?: VolumeDetail[];
  /** List of EBS volumes that were skipped from the malware scan. */
  skippedVolumeDetails?: VolumeDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeDetailsSchema: Schema<EbsVolumeDetails> = s.object<EbsVolumeDetails>(
  {
    scannedVolumeDetails: s.optional(s.array(s.lazy(() => volumeDetailSchema))),
    skippedVolumeDetails: s.optional(s.array(s.lazy(() => volumeDetailSchema))),
    _keysMap: {
      scannedVolumeDetails: "ScannedVolumeDetails",
      skippedVolumeDetails: "SkippedVolumeDetails",
    },
  },
  { additionalProperties: s.json() },
);
