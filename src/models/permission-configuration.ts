import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountLevelPermissionsSchema, type AccountLevelPermissions } from "./account-level-permissions.js";
import { bucketLevelPermissionsSchema, type BucketLevelPermissions } from "./bucket-level-permissions.js";

export type PermissionConfiguration = {
  bucketLevelPermissions?: BucketLevelPermissions;
  accountLevelPermissions?: AccountLevelPermissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionConfigurationSchema: Schema<PermissionConfiguration> =
  s.object<PermissionConfiguration>(
    {
      bucketLevelPermissions: s.optional(s.lazy(() => bucketLevelPermissionsSchema)),
      accountLevelPermissions: s.optional(s.lazy(() => accountLevelPermissionsSchema)),
      _keysMap: {
        bucketLevelPermissions: "BucketLevelPermissions",
        accountLevelPermissions: "AccountLevelPermissions",
      },
    },
    { additionalProperties: s.json() },
  );
