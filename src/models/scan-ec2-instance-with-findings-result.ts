import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsVolumesResultSchema, type EbsVolumesResult } from "./ebs-volumes-result.js";

export type ScanEc2InstanceWithFindingsResult = {
  ebsVolumes?: EbsVolumesResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanEc2InstanceWithFindingsResultSchema: Schema<ScanEc2InstanceWithFindingsResult> =
  s.object<ScanEc2InstanceWithFindingsResult>(
    {
      ebsVolumes: s.optional(s.lazy(() => ebsVolumesResultSchema)),
      _keysMap: {
        ebsVolumes: "EbsVolumes",
      },
    },
    { additionalProperties: s.json() },
  );
