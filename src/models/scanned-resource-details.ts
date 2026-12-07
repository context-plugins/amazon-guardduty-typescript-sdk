import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsSnapshotSchema, type EbsSnapshot } from "./ebs-snapshot.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type ScannedResourceDetails = {
  ebsVolume?: VolumeDetail;
  ebsSnapshot?: EbsSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scannedResourceDetailsSchema: Schema<ScannedResourceDetails> = s.object<ScannedResourceDetails>(
  {
    ebsVolume: s.optional(s.lazy(() => volumeDetailSchema)),
    ebsSnapshot: s.optional(s.lazy(() => ebsSnapshotSchema)),
    _keysMap: {
      ebsVolume: "EbsVolume",
      ebsSnapshot: "EbsSnapshot",
    },
  },
  { additionalProperties: s.json() },
);
