import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationS3LogsConfigurationResult = {
  /**
   * A value that describes whether S3 data event logs are automatically enabled for new members of
   * the organization.
   */
  autoEnable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationS3LogsConfigurationResultSchema: Schema<OrganizationS3LogsConfigurationResult> =
  s.object<OrganizationS3LogsConfigurationResult>(
    {
      autoEnable: s.boolean(),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
