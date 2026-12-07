import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationEbsVolumesResultSchema,
  type OrganizationEbsVolumesResult,
} from "./organization-ebs-volumes-result.js";

export type OrganizationScanEc2InstanceWithFindingsResult = {
  ebsVolumes?: OrganizationEbsVolumesResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationScanEc2InstanceWithFindingsResultSchema: Schema<OrganizationScanEc2InstanceWithFindingsResult> =
  s.object<OrganizationScanEc2InstanceWithFindingsResult>(
    {
      ebsVolumes: s.optional(s.lazy(() => organizationEbsVolumesResultSchema)),
      _keysMap: {
        ebsVolumes: "EbsVolumes",
      },
    },
    { additionalProperties: s.json() },
  );
