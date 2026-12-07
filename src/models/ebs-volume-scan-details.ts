import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanDetectionsSchema, type ScanDetections } from "./scan-detections.js";
import { scanTypeSchema, type ScanType } from "./scan-type.js";

export type EbsVolumeScanDetails = {
  /** Unique Id of the malware scan that generated the finding. */
  scanId?: string;
  /** Returns the start date and time of the malware scan. */
  scanStartedAt?: Date;
  /** Returns the completion date and time of the malware scan. */
  scanCompletedAt?: Date;
  /** GuardDuty finding ID that triggered a malware scan. */
  triggerFindingId?: string;
  /** Contains list of threat intelligence sources used to detect threats. */
  sources?: string[];
  scanDetections?: ScanDetections;
  /** Specifies the scan type that invoked the malware scan. */
  scanType?: ScanType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeScanDetailsSchema: Schema<EbsVolumeScanDetails> = s.object<EbsVolumeScanDetails>(
  {
    scanId: s.optional(s.string()),
    scanStartedAt: s.optional(s.dateTime()),
    scanCompletedAt: s.optional(s.dateTime()),
    triggerFindingId: s.optional(s.string()),
    sources: s.optional(s.array(s.string())),
    scanDetections: s.optional(s.lazy(() => scanDetectionsSchema)),
    scanType: s.optional(s.lazy(() => scanTypeSchema)),
    _keysMap: {
      scanId: "ScanId",
      scanStartedAt: "ScanStartedAt",
      scanCompletedAt: "ScanCompletedAt",
      triggerFindingId: "TriggerFindingId",
      sources: "Sources",
      scanDetections: "ScanDetections",
      scanType: "ScanType",
    },
  },
  { additionalProperties: s.json() },
);
