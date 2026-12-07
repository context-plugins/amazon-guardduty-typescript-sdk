import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";
import { scanResultDetailsSchema, type ScanResultDetails } from "./scan-result-details.js";
import { scanStatusSchema, type ScanStatus } from "./scan-status.js";
import { scanTypeSchema, type ScanType } from "./scan-type.js";
import { triggerDetailsSchema, type TriggerDetails } from "./trigger-details.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type Scan = {
  /**
   * The unique ID of the detector that is associated with the request. To find the detectorId in
   * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
   * API.
   */
  detectorId?: string;
  /**
   * The unique detector ID of the administrator account that the request is associated with. If the
   * account is an administrator, the AdminDetectorId will be the same as the one used for
   * DetectorId. To find the detectorId in the current Region, see the Settings page in the
   * GuardDuty console, or run the ListDetectors API.
   */
  adminDetectorId?: string;
  /** The unique scan ID associated with a scan entry. */
  scanId?: string;
  /** An enum value representing possible scan statuses. */
  scanStatus?: ScanStatus;
  /** Represents the reason for FAILED scan status. */
  failureReason?: string;
  /** The timestamp of when the scan was triggered. */
  scanStartTime?: Date;
  /** The timestamp of when the scan was finished. */
  scanEndTime?: Date;
  triggerDetails?: TriggerDetails;
  resourceDetails?: ResourceDetails;
  scanResultDetails?: ScanResultDetails;
  /** The ID for the account that belongs to the scan. */
  accountId?: string;
  /** Represents total bytes that were scanned. */
  totalBytes?: number;
  /** Represents the number of files that were scanned. */
  fileCount?: number;
  /** List of volumes that were attached to the original instance to be scanned. */
  attachedVolumes?: VolumeDetail[];
  /** Specifies the scan type that invoked the malware scan. */
  scanType?: ScanType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanSchema: Schema<Scan> = s.object<Scan>(
  {
    detectorId: s.optional(s.string()),
    adminDetectorId: s.optional(s.string()),
    scanId: s.optional(s.string()),
    scanStatus: s.optional(s.lazy(() => scanStatusSchema)),
    failureReason: s.optional(s.string()),
    scanStartTime: s.optional(s.dateTime()),
    scanEndTime: s.optional(s.dateTime()),
    triggerDetails: s.optional(s.lazy(() => triggerDetailsSchema)),
    resourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
    scanResultDetails: s.optional(s.lazy(() => scanResultDetailsSchema)),
    accountId: s.optional(s.string()),
    totalBytes: s.optional(s.int()),
    fileCount: s.optional(s.int()),
    attachedVolumes: s.optional(s.array(s.lazy(() => volumeDetailSchema))),
    scanType: s.optional(s.lazy(() => scanTypeSchema)),
    _keysMap: {
      detectorId: "DetectorId",
      adminDetectorId: "AdminDetectorId",
      scanId: "ScanId",
      scanStatus: "ScanStatus",
      failureReason: "FailureReason",
      scanStartTime: "ScanStartTime",
      scanEndTime: "ScanEndTime",
      triggerDetails: "TriggerDetails",
      resourceDetails: "ResourceDetails",
      scanResultDetails: "ScanResultDetails",
      accountId: "AccountId",
      totalBytes: "TotalBytes",
      fileCount: "FileCount",
      attachedVolumes: "AttachedVolumes",
      scanType: "ScanType",
    },
  },
  { additionalProperties: s.json() },
);
