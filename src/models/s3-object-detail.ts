import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ObjectDetail = {
  /** Amazon Resource Name (ARN) of the S3 object. */
  objectArn?: string;
  /** Key of the S3 object. */
  key?: string;
  /**
   * The entity tag is a hash of the S3 object. The ETag reflects changes only to the contents of an
   * object, and not its metadata.
   */
  eTag?: string;
  /** Hash of the threat detected in this finding. */
  hash?: string;
  /** Version ID of the object. */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectDetailSchema: Schema<S3ObjectDetail> = s.object<S3ObjectDetail>(
  {
    objectArn: s.optional(s.string()),
    key: s.optional(s.string()),
    eTag: s.optional(s.string()),
    hash: s.optional(s.string()),
    versionId: s.optional(s.string()),
    _keysMap: {
      objectArn: "ObjectArn",
      key: "Key",
      eTag: "ETag",
      hash: "Hash",
      versionId: "VersionId",
    },
  },
  { additionalProperties: s.json() },
);
