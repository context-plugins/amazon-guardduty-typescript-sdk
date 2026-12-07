import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether or not there is a setting that allows public access to the Amazon S3 buckets
 * through access control lists (ACLs).
 */
export const PublicAclAccess = {
  Blocked: "BLOCKED",
  Allowed: "ALLOWED",
} as const;
export type PublicAclAccess = (typeof PublicAclAccess)[keyof typeof PublicAclAccess] | (string & {});

export const publicAclAccessSchema: EnumSchema<PublicAclAccess> = s.enumOf<PublicAclAccess>(PublicAclAccess);
