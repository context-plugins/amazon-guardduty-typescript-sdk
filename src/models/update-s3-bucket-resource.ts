import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateS3BucketResource = {
  /**
   * Information about the specified object prefixes. The S3 object will be scanned only if it
   * belongs to any of the specified object prefixes.
   */
  objectPrefixes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateS3BucketResourceSchema: Schema<UpdateS3BucketResource> = s.object<UpdateS3BucketResource>(
  {
    objectPrefixes: s.optional(s.array(s.string())),
    _keysMap: {
      objectPrefixes: "ObjectPrefixes",
    },
  },
  { additionalProperties: s.json() },
);
