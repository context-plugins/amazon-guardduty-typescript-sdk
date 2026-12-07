import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsSnapshot = {
  /** The device name of the EBS snapshot that was scanned. */
  deviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSnapshotSchema: Schema<EbsSnapshot> = s.object<EbsSnapshot>(
  {
    deviceName: s.optional(s.string()),
    _keysMap: {
      deviceName: "DeviceName",
    },
  },
  { additionalProperties: s.json() },
);
