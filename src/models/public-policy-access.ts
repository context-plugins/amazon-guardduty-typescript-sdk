import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether or not there is a setting that allows public access to the Amazon S3 bucket
 * policy.
 */
export const PublicPolicyAccess = {
  Blocked: "BLOCKED",
  Allowed: "ALLOWED",
} as const;
export type PublicPolicyAccess = (typeof PublicPolicyAccess)[keyof typeof PublicPolicyAccess] | (string & {});

export const publicPolicyAccessSchema: EnumSchema<PublicPolicyAccess> =
  s.enumOf<PublicPolicyAccess>(PublicPolicyAccess);
