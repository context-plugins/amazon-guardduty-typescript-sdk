import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultServerSideEncryptionSchema,
  type DefaultServerSideEncryption,
} from "./default-server-side-encryption.js";
import { ownerSchema, type Owner } from "./owner.js";
import { publicAccessSchema, type PublicAccess } from "./public-access.js";
import { s3ObjectDetailSchema, type S3ObjectDetail } from "./s3-object-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type S3BucketDetail = {
  /** The Amazon Resource Name (ARN) of the S3 bucket. */
  arn?: string;
  /** The name of the S3 bucket. */
  name?: string;
  /** Describes whether the bucket is a source or destination bucket. */
  type?: string;
  /** The date and time the bucket was created at. */
  createdAt?: Date;
  owner?: Owner;
  /** All tags attached to the S3 bucket */
  tags?: Tag[];
  defaultServerSideEncryption?: DefaultServerSideEncryption;
  publicAccess?: PublicAccess;
  /** Information about the S3 object that was scanned. */
  s3ObjectDetails?: S3ObjectDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketDetailSchema: Schema<S3BucketDetail> = s.object<S3BucketDetail>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    owner: s.optional(s.lazy(() => ownerSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    defaultServerSideEncryption: s.optional(s.lazy(() => defaultServerSideEncryptionSchema)),
    publicAccess: s.optional(s.lazy(() => publicAccessSchema)),
    s3ObjectDetails: s.optional(s.array(s.lazy(() => s3ObjectDetailSchema))),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      type: "Type",
      createdAt: "CreatedAt",
      owner: "Owner",
      tags: "Tags",
      defaultServerSideEncryption: "DefaultServerSideEncryption",
      publicAccess: "PublicAccess",
      s3ObjectDetails: "S3ObjectDetails",
    },
  },
  { additionalProperties: s.json() },
);
