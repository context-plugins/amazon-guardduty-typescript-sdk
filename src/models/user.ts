import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "./account.js";

export type User = {
  /** The name of the user. */
  name: string;
  /** The unique identifier of the user. */
  uid: string;
  /** The type of the user. */
  type: string;
  /** The credentials of the user ID. */
  credentialUid?: string;
  account?: Account;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSchema: Schema<User> = s.object<User>(
  {
    name: s.string(),
    uid: s.string(),
    type: s.string(),
    credentialUid: s.optional(s.string()),
    account: s.optional(s.lazy(() => accountSchema)),
    _keysMap: {
      name: "Name",
      uid: "Uid",
      type: "Type",
      credentialUid: "CredentialUid",
      account: "Account",
    },
  },
  { additionalProperties: s.json() },
);
