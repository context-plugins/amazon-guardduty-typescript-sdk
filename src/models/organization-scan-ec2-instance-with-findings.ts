import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationEbsVolumesSchema, type OrganizationEbsVolumes } from "./organization-ebs-volumes.js";

export type OrganizationScanEc2InstanceWithFindings = {
  ebsVolumes?: OrganizationEbsVolumes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationScanEc2InstanceWithFindingsSchema: Schema<OrganizationScanEc2InstanceWithFindings> =
  s.object<OrganizationScanEc2InstanceWithFindings>(
    {
      ebsVolumes: s.optional(s.lazy(() => organizationEbsVolumesSchema)),
      _keysMap: {
        ebsVolumes: "EbsVolumes",
      },
    },
    { additionalProperties: s.json() },
  );
