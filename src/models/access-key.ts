import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessKey = {
  /** Principal ID of the user. */
  principalId?: string;
  /** Name of the user. */
  userName?: string;
  /** Type of the user. */
  userType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeySchema: Schema<AccessKey> = s.object<AccessKey>(
  {
    principalId: s.optional(s.string()),
    userName: s.optional(s.string()),
    userType: s.optional(s.string()),
    _keysMap: {
      principalId: "PrincipalId",
      userName: "UserName",
      userType: "UserType",
    },
  },
  { additionalProperties: s.json() },
);
