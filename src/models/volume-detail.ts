import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeDetail = {
  /** EBS volume ARN information. */
  volumeArn?: string;
  /** The EBS volume type. */
  volumeType?: string;
  /** The device name for the EBS volume. */
  deviceName?: string;
  /** EBS volume size in GB. */
  volumeSizeInGb?: number;
  /** EBS volume encryption type. */
  encryptionType?: string;
  /** Snapshot ARN of the EBS volume. */
  snapshotArn?: string;
  /** KMS key ARN used to encrypt the EBS volume. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeDetailSchema: Schema<VolumeDetail> = s.object<VolumeDetail>(
  {
    volumeArn: s.optional(s.string()),
    volumeType: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    volumeSizeInGb: s.optional(s.int()),
    encryptionType: s.optional(s.string()),
    snapshotArn: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      volumeArn: "VolumeArn",
      volumeType: "VolumeType",
      deviceName: "DeviceName",
      volumeSizeInGb: "VolumeSizeInGB",
      encryptionType: "EncryptionType",
      snapshotArn: "SnapshotArn",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
