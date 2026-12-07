import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultServerSideEncryption = {
  /** The type of encryption used for objects within the S3 bucket. */
  encryptionType?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket
   * EncryptionType is aws:kms.
   */
  kmsMasterKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultServerSideEncryptionSchema: Schema<DefaultServerSideEncryption> =
  s.object<DefaultServerSideEncryption>(
    {
      encryptionType: s.optional(s.string()),
      kmsMasterKeyArn: s.optional(s.string()),
      _keysMap: {
        encryptionType: "EncryptionType",
        kmsMasterKeyArn: "KmsMasterKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
