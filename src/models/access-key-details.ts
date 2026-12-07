import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessKeyDetails = {
  /** The access key ID of the user. */
  accessKeyId?: string;
  /** The principal ID of the user. */
  principalId?: string;
  /** The name of the user. */
  userName?: string;
  /** The type of the user. */
  userType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeyDetailsSchema: Schema<AccessKeyDetails> = s.object<AccessKeyDetails>(
  {
    accessKeyId: s.optional(s.string()),
    principalId: s.optional(s.string()),
    userName: s.optional(s.string()),
    userType: s.optional(s.string()),
    _keysMap: {
      accessKeyId: "AccessKeyId",
      principalId: "PrincipalId",
      userName: "UserName",
      userType: "UserType",
    },
  },
  { additionalProperties: s.json() },
);
