import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether or not there is a setting that restricts access to the bucket with specified
 * policies.
 */
export const PublicBucketRestrictBehavior = {
  Restricted: "RESTRICTED",
  NotRestricted: "NOT_RESTRICTED",
} as const;
export type PublicBucketRestrictBehavior =
  | (typeof PublicBucketRestrictBehavior)[keyof typeof PublicBucketRestrictBehavior]
  | (string & {});

export const publicBucketRestrictBehaviorSchema: EnumSchema<PublicBucketRestrictBehavior> =
  s.enumOf<PublicBucketRestrictBehavior>(PublicBucketRestrictBehavior);
