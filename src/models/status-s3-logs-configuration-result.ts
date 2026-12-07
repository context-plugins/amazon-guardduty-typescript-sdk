import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A value that describes whether S3 data event logs are automatically enabled for new members of
 * the organization.
 */
export const StatusS3LogsConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusS3LogsConfigurationResult =
  | (typeof StatusS3LogsConfigurationResult)[keyof typeof StatusS3LogsConfigurationResult]
  | (string & {});

export const statusS3LogsConfigurationResultSchema: EnumSchema<StatusS3LogsConfigurationResult> =
  s.enumOf<StatusS3LogsConfigurationResult>(StatusS3LogsConfigurationResult);
