import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationEbsVolumes = {
  /**
   * Whether scanning EBS volumes should be auto-enabled for new members joining the organization.
   */
  autoEnable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationEbsVolumesSchema: Schema<OrganizationEbsVolumes> = s.object<OrganizationEbsVolumes>(
  {
    autoEnable: s.optional(s.boolean()),
    _keysMap: {
      autoEnable: "AutoEnable",
    },
  },
  { additionalProperties: s.json() },
);
