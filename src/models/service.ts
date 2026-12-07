import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { detectionSchema, type Detection } from "./detection.js";
import { ebsVolumeScanDetailsSchema, type EbsVolumeScanDetails } from "./ebs-volume-scan-details.js";
import { evidenceSchema, type Evidence } from "./evidence.js";
import { malwareScanDetailsSchema, type MalwareScanDetails } from "./malware-scan-details.js";
import { runtimeDetailsSchema, type RuntimeDetails } from "./runtime-details.js";
import { serviceAdditionalInfoSchema, type ServiceAdditionalInfo } from "./service-additional-info.js";

export type Service = {
  action?: Action;
  evidence?: Evidence;
  /** Indicates whether this finding is archived. */
  archived?: boolean;
  /** The total count of the occurrences of this finding type. */
  count?: number;
  /** The detector ID for the GuardDuty service. */
  detectorId?: string;
  /** The first-seen timestamp of the activity that prompted GuardDuty to generate this finding. */
  eventFirstSeen?: string;
  /** The last-seen timestamp of the activity that prompted GuardDuty to generate this finding. */
  eventLastSeen?: string;
  /** The resource role information for this finding. */
  resourceRole?: string;
  /** The name of the Amazon Web Services service (GuardDuty) that generated a finding. */
  serviceName?: string;
  /** Feedback that was submitted about the finding. */
  userFeedback?: string;
  additionalInfo?: ServiceAdditionalInfo;
  /** The name of the feature that generated a finding. */
  featureName?: string;
  ebsVolumeScanDetails?: EbsVolumeScanDetails;
  runtimeDetails?: RuntimeDetails;
  detection?: Detection;
  malwareScanDetails?: MalwareScanDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSchema: Schema<Service> = s.object<Service>(
  {
    action: s.optional(s.lazy(() => actionSchema)),
    evidence: s.optional(s.lazy(() => evidenceSchema)),
    archived: s.optional(s.boolean()),
    count: s.optional(s.int()),
    detectorId: s.optional(s.string()),
    eventFirstSeen: s.optional(s.string()),
    eventLastSeen: s.optional(s.string()),
    resourceRole: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    userFeedback: s.optional(s.string()),
    additionalInfo: s.optional(s.lazy(() => serviceAdditionalInfoSchema)),
    featureName: s.optional(s.string()),
    ebsVolumeScanDetails: s.optional(s.lazy(() => ebsVolumeScanDetailsSchema)),
    runtimeDetails: s.optional(s.lazy(() => runtimeDetailsSchema)),
    detection: s.optional(s.lazy(() => detectionSchema)),
    malwareScanDetails: s.optional(s.lazy(() => malwareScanDetailsSchema)),
    _keysMap: {
      action: "Action",
      evidence: "Evidence",
      archived: "Archived",
      count: "Count",
      detectorId: "DetectorId",
      eventFirstSeen: "EventFirstSeen",
      eventLastSeen: "EventLastSeen",
      resourceRole: "ResourceRole",
      serviceName: "ServiceName",
      userFeedback: "UserFeedback",
      additionalInfo: "AdditionalInfo",
      featureName: "FeatureName",
      ebsVolumeScanDetails: "EbsVolumeScanDetails",
      runtimeDetails: "RuntimeDetails",
      detection: "Detection",
      malwareScanDetails: "MalwareScanDetails",
    },
  },
  { additionalProperties: s.json() },
);
