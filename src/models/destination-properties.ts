import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationProperties = {
  /**
   * The ARN of the resource to publish to. To specify an S3 bucket folder use the following format:
   * arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/
   */
  destinationArn?: string;
  /** The ARN of the KMS key to use for encryption. */
  kmsKeyArn?: string;
  /**
   * The 12-digit Amazon Web Services account ID of the account that owns the Amazon S3 bucket
   * specified in the DestinationArn parameter. When you provide this value, GuardDuty verifies that
   * the specified account owns the bucket before it exports findings. If the account ID doesn't
   * match the actual owner of the bucket, GuardDuty doesn't export findings to that bucket. This
   * helps prevent GuardDuty from exporting your findings to a bucket that a different Amazon Web
   * Services account owns (for example, if the original bucket was deleted and its name was later
   * claimed by another account). If you don't
   */
  expectedBucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationPropertiesSchema: Schema<DestinationProperties> = s.object<DestinationProperties>(
  {
    destinationArn: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    expectedBucketOwner: s.optional(s.string()),
    _keysMap: {
      destinationArn: "DestinationArn",
      kmsKeyArn: "KmsKeyArn",
      expectedBucketOwner: "ExpectedBucketOwner",
    },
  },
  { additionalProperties: s.json() },
);
