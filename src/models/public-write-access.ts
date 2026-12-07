import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether or not the public write access is allowed for an Amazon S3 bucket. */
export const PublicWriteAccess = {
  Blocked: "BLOCKED",
  Allowed: "ALLOWED",
} as const;
export type PublicWriteAccess = (typeof PublicWriteAccess)[keyof typeof PublicWriteAccess] | (string & {});

export const publicWriteAccessSchema: EnumSchema<PublicWriteAccess> =
  s.enumOf<PublicWriteAccess>(PublicWriteAccess);
