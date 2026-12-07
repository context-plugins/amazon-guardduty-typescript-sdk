import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the scan status of this particular resource, if applicable. */
export const ScanStatusReason = {
  AccessDenied: "ACCESS_DENIED",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  SnapshotSizeLimitExceeded: "SNAPSHOT_SIZE_LIMIT_EXCEEDED",
  ResourceUnavailable: "RESOURCE_UNAVAILABLE",
  InconsistentSource: "INCONSISTENT_SOURCE",
  IncrementalNoDifference: "INCREMENTAL_NO_DIFFERENCE",
  NoEbsVolumesFound: "NO_EBS_VOLUMES_FOUND",
  UnsupportedProductCodeType: "UNSUPPORTED_PRODUCT_CODE_TYPE",
  AmiSnapshotLimitExceeded: "AMI_SNAPSHOT_LIMIT_EXCEEDED",
  UnrelatedResources: "UNRELATED_RESOURCES",
  BaseResourceNotScanned: "BASE_RESOURCE_NOT_SCANNED",
  BaseCreatedAfterTarget: "BASE_CREATED_AFTER_TARGET",
  UnsupportedForIncremental: "UNSUPPORTED_FOR_INCREMENTAL",
  UnsupportedAmi: "UNSUPPORTED_AMI",
  UnsupportedSnapshot: "UNSUPPORTED_SNAPSHOT",
  UnsupportedCompositeRecoveryPoint: "UNSUPPORTED_COMPOSITE_RECOVERY_POINT",
  AllFilesSkippedOrFailed: "ALL_FILES_SKIPPED_OR_FAILED",
} as const;
export type ScanStatusReason = (typeof ScanStatusReason)[keyof typeof ScanStatusReason] | (string & {});

export const scanStatusReasonSchema: EnumSchema<ScanStatusReason> =
  s.enumOf<ScanStatusReason>(ScanStatusReason);
