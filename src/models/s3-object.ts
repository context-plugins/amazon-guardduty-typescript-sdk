import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Object = {
  /**
   * The entity tag is a hash of the Amazon S3 object. The ETag reflects changes only to the
   * contents of an object, and not its metadata.
   */
  eTag?: string;
  /** The key of the Amazon S3 object. */
  key?: string;
  /** The version Id of the Amazon S3 object. */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectSchema: Schema<S3Object> = s.object<S3Object>(
  {
    eTag: s.optional(s.string()),
    key: s.optional(s.string()),
    versionId: s.optional(s.string()),
    _keysMap: {
      eTag: "ETag",
      key: "Key",
      versionId: "VersionId",
    },
  },
  { additionalProperties: s.json() },
);
