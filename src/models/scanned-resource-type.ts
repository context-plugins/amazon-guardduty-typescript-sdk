import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type of the scanned resource. */
export const ScannedResourceType = {
  EbsRecoveryPoint: "EBS_RECOVERY_POINT",
  EbsSnapshot: "EBS_SNAPSHOT",
  EbsVolume: "EBS_VOLUME",
  Ec2Ami: "EC2_AMI",
  Ec2Instance: "EC2_INSTANCE",
  Ec2RecoveryPoint: "EC2_RECOVERY_POINT",
  S3RecoveryPoint: "S3_RECOVERY_POINT",
  S3Bucket: "S3_BUCKET",
  S3PointInTimeRecovery: "S3_POINT_IN_TIME_RECOVERY",
} as const;
export type ScannedResourceType =
  | (typeof ScannedResourceType)[keyof typeof ScannedResourceType]
  | (string & {});

export const scannedResourceTypeSchema: EnumSchema<ScannedResourceType> =
  s.enumOf<ScannedResourceType>(ScannedResourceType);
