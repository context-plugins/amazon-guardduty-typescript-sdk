import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createS3BucketResourceSchema, type CreateS3BucketResource } from "./create-s3-bucket-resource.js";

export type CreateProtectedResource = {
  s3Bucket?: CreateS3BucketResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProtectedResourceSchema: Schema<CreateProtectedResource> =
  s.object<CreateProtectedResource>(
    {
      s3Bucket: s.optional(s.lazy(() => createS3BucketResourceSchema)),
      _keysMap: {
        s3Bucket: "S3Bucket",
      },
    },
    { additionalProperties: s.json() },
  );
