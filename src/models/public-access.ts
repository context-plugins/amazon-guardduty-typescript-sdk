import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionConfigurationSchema, type PermissionConfiguration } from "./permission-configuration.js";

export type PublicAccess = {
  permissionConfiguration?: PermissionConfiguration;
  /** Describes the effective permission on this bucket after factoring all attached policies. */
  effectivePermission?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicAccessSchema: Schema<PublicAccess> = s.object<PublicAccess>(
  {
    permissionConfiguration: s.optional(s.lazy(() => permissionConfigurationSchema)),
    effectivePermission: s.optional(s.string()),
    _keysMap: {
      permissionConfiguration: "PermissionConfiguration",
      effectivePermission: "EffectivePermission",
    },
  },
  { additionalProperties: s.json() },
);
