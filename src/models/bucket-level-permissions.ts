import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessControlListSchema, type AccessControlList } from "./access-control-list.js";
import { blockPublicAccessSchema, type BlockPublicAccess } from "./block-public-access.js";
import { bucketPolicySchema, type BucketPolicy } from "./bucket-policy.js";

export type BucketLevelPermissions = {
  accessControlList?: AccessControlList;
  bucketPolicy?: BucketPolicy;
  blockPublicAccess?: BlockPublicAccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketLevelPermissionsSchema: Schema<BucketLevelPermissions> = s.object<BucketLevelPermissions>(
  {
    accessControlList: s.optional(s.lazy(() => accessControlListSchema)),
    bucketPolicy: s.optional(s.lazy(() => bucketPolicySchema)),
    blockPublicAccess: s.optional(s.lazy(() => blockPublicAccessSchema)),
    _keysMap: {
      accessControlList: "AccessControlList",
      bucketPolicy: "BucketPolicy",
      blockPublicAccess: "BlockPublicAccess",
    },
  },
  { additionalProperties: s.json() },
);
