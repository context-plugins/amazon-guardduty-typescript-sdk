import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether or not the public read access is allowed for an Amazon S3 bucket. */
export const PublicReadAccess = {
  Blocked: "BLOCKED",
  Allowed: "ALLOWED",
} as const;
export type PublicReadAccess = (typeof PublicReadAccess)[keyof typeof PublicReadAccess] | (string & {});

export const publicReadAccessSchema: EnumSchema<PublicReadAccess> =
  s.enumOf<PublicReadAccess>(PublicReadAccess);
