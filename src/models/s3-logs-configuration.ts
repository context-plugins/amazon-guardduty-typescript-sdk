import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3LogsConfiguration = {
  /** The status of S3 data event logs as a data source. */
  enable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LogsConfigurationSchema: Schema<S3LogsConfiguration> = s.object<S3LogsConfiguration>(
  {
    enable: s.boolean(),
    _keysMap: {
      enable: "Enable",
    },
  },
  { additionalProperties: s.json() },
);
