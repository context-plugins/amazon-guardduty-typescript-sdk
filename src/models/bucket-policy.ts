import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketPolicy = {
  /**
   * A value that indicates whether public read access for the bucket is enabled through a bucket
   * policy.
   */
  allowsPublicReadAccess?: boolean;
  /**
   * A value that indicates whether public write access for the bucket is enabled through a bucket
   * policy.
   */
  allowsPublicWriteAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketPolicySchema: Schema<BucketPolicy> = s.object<BucketPolicy>(
  {
    allowsPublicReadAccess: s.optional(s.boolean()),
    allowsPublicWriteAccess: s.optional(s.boolean()),
    _keysMap: {
      allowsPublicReadAccess: "AllowsPublicReadAccess",
      allowsPublicWriteAccess: "AllowsPublicWriteAccess",
    },
  },
  { additionalProperties: s.json() },
);
