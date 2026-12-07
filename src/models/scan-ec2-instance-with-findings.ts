import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanEc2InstanceWithFindings = {
  /** Describes the configuration for scanning EBS volumes as data source. */
  ebsVolumes?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanEc2InstanceWithFindingsSchema: Schema<ScanEc2InstanceWithFindings> =
  s.object<ScanEc2InstanceWithFindings>(
    {
      ebsVolumes: s.optional(s.boolean()),
      _keysMap: {
        ebsVolumes: "EbsVolumes",
      },
    },
    { additionalProperties: s.json() },
  );
