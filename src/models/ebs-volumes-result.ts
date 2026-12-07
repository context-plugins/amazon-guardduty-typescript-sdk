import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEbsVolumesResultSchema, type StatusEbsVolumesResult } from "./status-ebs-volumes-result.js";

export type EbsVolumesResult = {
  /** Describes whether scanning EBS volumes is enabled as a data source. */
  status?: StatusEbsVolumesResult;
  /**
   * Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data
   * source.
   */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumesResultSchema: Schema<EbsVolumesResult> = s.object<EbsVolumesResult>(
  {
    status: s.optional(s.lazy(() => statusEbsVolumesResultSchema)),
    reason: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
