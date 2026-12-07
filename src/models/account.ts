import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Account = {
  /**
   * The Amazon Web Services account ID within which the activity took place. This may differ from
   * the account that owns the user identity.
   */
  uid: string;
  /** Name of the member's Amazon Web Services account. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    uid: s.string(),
    name: s.optional(s.string()),
    _keysMap: {
      uid: "Uid",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
