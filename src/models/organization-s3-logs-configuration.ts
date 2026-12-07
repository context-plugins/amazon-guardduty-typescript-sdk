import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationS3LogsConfiguration = {
  /**
   * A value that contains information on whether S3 data event logs will be enabled automatically
   * as a data source for the organization.
   */
  autoEnable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationS3LogsConfigurationSchema: Schema<OrganizationS3LogsConfiguration> =
  s.object<OrganizationS3LogsConfiguration>(
    {
      autoEnable: s.boolean(),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
