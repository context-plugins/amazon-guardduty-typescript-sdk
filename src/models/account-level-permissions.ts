import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockPublicAccessSchema, type BlockPublicAccess } from "./block-public-access.js";

export type AccountLevelPermissions = {
  blockPublicAccess?: BlockPublicAccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountLevelPermissionsSchema: Schema<AccountLevelPermissions> =
  s.object<AccountLevelPermissions>(
    {
      blockPublicAccess: s.optional(s.lazy(() => blockPublicAccessSchema)),
      _keysMap: {
        blockPublicAccess: "BlockPublicAccess",
      },
    },
    { additionalProperties: s.json() },
  );
