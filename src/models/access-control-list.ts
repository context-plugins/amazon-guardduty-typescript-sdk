import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessControlList = {
  /**
   * A value that indicates whether public read access for the bucket is enabled through an Access
   * Control List (ACL).
   */
  allowsPublicReadAccess?: boolean;
  /**
   * A value that indicates whether public write access for the bucket is enabled through an Access
   * Control List (ACL).
   */
  allowsPublicWriteAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessControlListSchema: Schema<AccessControlList> = s.object<AccessControlList>(
  {
    allowsPublicReadAccess: s.optional(s.boolean()),
    allowsPublicWriteAccess: s.optional(s.boolean()),
    _keysMap: {
      allowsPublicReadAccess: "AllowsPublicReadAccess",
      allowsPublicWriteAccess: "AllowsPublicWriteAccess",
    },
  },
  { additionalProperties: s.json() },
);
