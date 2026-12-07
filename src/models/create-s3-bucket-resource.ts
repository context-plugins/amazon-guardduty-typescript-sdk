import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateS3BucketResource = {
  /** Name of the S3 bucket. */
  bucketName?: string;
  /**
   * Information about the specified object prefixes. The S3 object will be scanned only if it
   * belongs to any of the specified object prefixes.
   */
  objectPrefixes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createS3BucketResourceSchema: Schema<CreateS3BucketResource> = s.object<CreateS3BucketResource>(
  {
    bucketName: s.optional(s.string()),
    objectPrefixes: s.optional(s.array(s.string())),
    _keysMap: {
      bucketName: "BucketName",
      objectPrefixes: "ObjectPrefixes",
    },
  },
  { additionalProperties: s.json() },
);
