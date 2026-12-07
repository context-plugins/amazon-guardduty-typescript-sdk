import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateS3BucketResourceSchema, type UpdateS3BucketResource } from "./update-s3-bucket-resource.js";

export type UpdateProtectedResource = {
  s3Bucket?: UpdateS3BucketResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProtectedResourceSchema: Schema<UpdateProtectedResource> =
  s.object<UpdateProtectedResource>(
    {
      s3Bucket: s.optional(s.lazy(() => updateS3BucketResourceSchema)),
      _keysMap: {
        s3Bucket: "S3Bucket",
      },
    },
    { additionalProperties: s.json() },
  );
