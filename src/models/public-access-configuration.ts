import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicAclAccessSchema, type PublicAclAccess } from "./public-acl-access.js";
import { publicAclIgnoreBehaviorSchema, type PublicAclIgnoreBehavior } from "./public-acl-ignore-behavior.js";
import {
  publicBucketRestrictBehaviorSchema,
  type PublicBucketRestrictBehavior,
} from "./public-bucket-restrict-behavior.js";
import { publicPolicyAccessSchema, type PublicPolicyAccess } from "./public-policy-access.js";

export type PublicAccessConfiguration = {
  /**
   * Indicates whether or not there is a setting that allows public access to the Amazon S3 buckets
   * through access control lists (ACLs).
   */
  publicAclAccess?: PublicAclAccess;
  /**
   * Indicates whether or not there is a setting that allows public access to the Amazon S3 bucket
   * policy.
   */
  publicPolicyAccess?: PublicPolicyAccess;
  /**
   * Indicates whether or not there is a setting that ignores all public access control lists (ACLs)
   * on the Amazon S3 bucket and the objects that it contains.
   */
  publicAclIgnoreBehavior?: PublicAclIgnoreBehavior;
  /**
   * Indicates whether or not there is a setting that restricts access to the bucket with specified
   * policies.
   */
  publicBucketRestrictBehavior?: PublicBucketRestrictBehavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicAccessConfigurationSchema: Schema<PublicAccessConfiguration> =
  s.object<PublicAccessConfiguration>(
    {
      publicAclAccess: s.optional(s.lazy(() => publicAclAccessSchema)),
      publicPolicyAccess: s.optional(s.lazy(() => publicPolicyAccessSchema)),
      publicAclIgnoreBehavior: s.optional(s.lazy(() => publicAclIgnoreBehaviorSchema)),
      publicBucketRestrictBehavior: s.optional(s.lazy(() => publicBucketRestrictBehaviorSchema)),
      _keysMap: {
        publicAclAccess: "PublicAclAccess",
        publicPolicyAccess: "PublicPolicyAccess",
        publicAclIgnoreBehavior: "PublicAclIgnoreBehavior",
        publicBucketRestrictBehavior: "PublicBucketRestrictBehavior",
      },
    },
    { additionalProperties: s.json() },
  );
