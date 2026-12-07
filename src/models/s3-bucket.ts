import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicAccessConfigurationSchema,
  type PublicAccessConfiguration,
} from "./public-access-configuration.js";
import { publicReadAccessSchema, type PublicReadAccess } from "./public-read-access.js";
import { publicWriteAccessSchema, type PublicWriteAccess } from "./public-write-access.js";

export type S3Bucket = {
  /** The owner ID of the associated S3Amazon S3bucket. */
  ownerId?: string;
  /** The timestamp at which the Amazon S3 bucket was created. */
  createdAt?: Date;
  /**
   * The type of encryption used for the Amazon S3 buckets and its objects. For more information,
   * see Protecting data with server-side encryption in the Amazon S3 User Guide.
   */
  encryptionType?: string;
  /**
   * The Amazon Resource Name (ARN) of the encryption key that is used to encrypt the Amazon S3
   * bucket and its objects.
   */
  encryptionKeyArn?: string;
  /**
   * Describes the effective permissions on this S3 bucket, after factoring all the attached
   * policies.
   */
  effectivePermission?: string;
  /** Indicates whether or not the public read access is allowed for an Amazon S3 bucket. */
  publicReadAccess?: PublicReadAccess;
  /** Indicates whether or not the public write access is allowed for an Amazon S3 bucket. */
  publicWriteAccess?: PublicWriteAccess;
  accountPublicAccess?: PublicAccessConfiguration;
  bucketPublicAccess?: PublicAccessConfiguration;
  /** Represents a list of Amazon S3 object identifiers. */
  s3ObjectUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BucketSchema: Schema<S3Bucket> = s.object<S3Bucket>(
  {
    ownerId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    encryptionType: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    effectivePermission: s.optional(s.string()),
    publicReadAccess: s.optional(s.lazy(() => publicReadAccessSchema)),
    publicWriteAccess: s.optional(s.lazy(() => publicWriteAccessSchema)),
    accountPublicAccess: s.optional(s.lazy(() => publicAccessConfigurationSchema)),
    bucketPublicAccess: s.optional(s.lazy(() => publicAccessConfigurationSchema)),
    s3ObjectUids: s.optional(s.array(s.string())),
    _keysMap: {
      ownerId: "OwnerId",
      createdAt: "CreatedAt",
      encryptionType: "EncryptionType",
      encryptionKeyArn: "EncryptionKeyArn",
      effectivePermission: "EffectivePermission",
      publicReadAccess: "PublicReadAccess",
      publicWriteAccess: "PublicWriteAccess",
      accountPublicAccess: "AccountPublicAccess",
      bucketPublicAccess: "BucketPublicAccess",
      s3ObjectUids: "S3ObjectUids",
    },
  },
  { additionalProperties: s.json() },
);
