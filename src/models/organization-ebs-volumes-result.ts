import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationEbsVolumesResult = {
  /**
   * An object that contains the status of whether scanning EBS volumes should be auto-enabled for
   * new members joining the organization.
   */
  autoEnable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationEbsVolumesResultSchema: Schema<OrganizationEbsVolumesResult> =
  s.object<OrganizationEbsVolumesResult>(
    {
      autoEnable: s.optional(s.boolean()),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
