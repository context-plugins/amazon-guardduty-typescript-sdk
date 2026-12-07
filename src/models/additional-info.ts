import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdditionalInfo = {
  /** The version ID of the S3 object, if applicable. */
  versionId?: string;
  /** The device name of the EBS volume, if applicable. */
  deviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalInfoSchema: Schema<AdditionalInfo> = s.object<AdditionalInfo>(
  {
    versionId: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    _keysMap: {
      versionId: "VersionId",
      deviceName: "DeviceName",
    },
  },
  { additionalProperties: s.json() },
);
