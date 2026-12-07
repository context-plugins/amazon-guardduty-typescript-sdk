import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether or not there is a setting that ignores all public access control lists (ACLs)
 * on the Amazon S3 bucket and the objects that it contains.
 */
export const PublicAclIgnoreBehavior = {
  Ignored: "IGNORED",
  NotIgnored: "NOT_IGNORED",
} as const;
export type PublicAclIgnoreBehavior =
  | (typeof PublicAclIgnoreBehavior)[keyof typeof PublicAclIgnoreBehavior]
  | (string & {});

export const publicAclIgnoreBehaviorSchema: EnumSchema<PublicAclIgnoreBehavior> =
  s.enumOf<PublicAclIgnoreBehavior>(PublicAclIgnoreBehavior);
