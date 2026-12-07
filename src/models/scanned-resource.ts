import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanStatusReasonSchema, type ScanStatusReason } from "./scan-status-reason.js";
import { scannedResourceDetailsSchema, type ScannedResourceDetails } from "./scanned-resource-details.js";
import { scannedResourceStatusSchema, type ScannedResourceStatus } from "./scanned-resource-status.js";
import { scannedResourceTypeSchema, type ScannedResourceType } from "./scanned-resource-type.js";

export type ScannedResource = {
  /** Amazon Resource Name (ARN) of the scanned resource. */
  scannedResourceArn?: string;
  /** The resource type of the scanned resource. */
  scannedResourceType?: ScannedResourceType;
  /** The status of the scanned resource. */
  scannedResourceStatus?: ScannedResourceStatus;
  /** The reason for the scan status of this particular resource, if applicable. */
  scanStatusReason?: ScanStatusReason;
  resourceDetails?: ScannedResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scannedResourceSchema: Schema<ScannedResource> = s.object<ScannedResource>(
  {
    scannedResourceArn: s.optional(s.string()),
    scannedResourceType: s.optional(s.lazy(() => scannedResourceTypeSchema)),
    scannedResourceStatus: s.optional(s.lazy(() => scannedResourceStatusSchema)),
    scanStatusReason: s.optional(s.lazy(() => scanStatusReasonSchema)),
    resourceDetails: s.optional(s.lazy(() => scannedResourceDetailsSchema)),
    _keysMap: {
      scannedResourceArn: "ScannedResourceArn",
      scannedResourceType: "ScannedResourceType",
      scannedResourceStatus: "ScannedResourceStatus",
      scanStatusReason: "ScanStatusReason",
      resourceDetails: "ResourceDetails",
    },
  },
  { additionalProperties: s.json() },
);
