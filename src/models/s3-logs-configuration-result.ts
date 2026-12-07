import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusS3LogsConfigurationResultSchema,
  type StatusS3LogsConfigurationResult,
} from "./status-s3-logs-configuration-result.js";

export type S3LogsConfigurationResult = {
  /**
   * A value that describes whether S3 data event logs are automatically enabled for new members of
   * the organization.
   */
  status: StatusS3LogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LogsConfigurationResultSchema: Schema<S3LogsConfigurationResult> =
  s.object<S3LogsConfigurationResult>(
    {
      status: statusS3LogsConfigurationResultSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
