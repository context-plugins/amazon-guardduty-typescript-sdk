import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockPublicAccess = {
  /** Indicates if S3 Block Public Access is set to IgnorePublicAcls. */
  ignorePublicAcls?: boolean;
  /** Indicates if S3 Block Public Access is set to RestrictPublicBuckets. */
  restrictPublicBuckets?: boolean;
  /** Indicates if S3 Block Public Access is set to BlockPublicAcls. */
  blockPublicAcls?: boolean;
  /** Indicates if S3 Block Public Access is set to BlockPublicPolicy. */
  blockPublicPolicy?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockPublicAccessSchema: Schema<BlockPublicAccess> = s.object<BlockPublicAccess>(
  {
    ignorePublicAcls: s.optional(s.boolean()),
    restrictPublicBuckets: s.optional(s.boolean()),
    blockPublicAcls: s.optional(s.boolean()),
    blockPublicPolicy: s.optional(s.boolean()),
    _keysMap: {
      ignorePublicAcls: "IgnorePublicAcls",
      restrictPublicBuckets: "RestrictPublicBuckets",
      blockPublicAcls: "BlockPublicAcls",
      blockPublicPolicy: "BlockPublicPolicy",
    },
  },
  { additionalProperties: s.json() },
);
