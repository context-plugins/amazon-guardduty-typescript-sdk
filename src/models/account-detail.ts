import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountDetail = {
  /** The member account ID. */
  accountId: string;
  /**
   * The email address of the member account. The following list includes the rules for a valid
   * email address: The email address must be a minimum of 6 and a maximum of 64 characters long.
   * All characters must be 7-bit ASCII characters. There must be one and only one \@ symbol, which
   * separates the local name from the domain name. The local name can't contain any of the
   * following characters: whitespace, " ' ( ) &lt; &gt; [ ] : ' , \ | % &amp; The local name can't
   * begin with a dot (.). The domain name can consist of only the characters [a-z], [A-Z], [0-9],
   * hyphen (-), or dot (.). The domain name can't
   */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountDetailSchema: Schema<AccountDetail> = s.object<AccountDetail>(
  {
    accountId: s.string(),
    email: s.string(),
    _keysMap: {
      accountId: "AccountId",
      email: "Email",
    },
  },
  { additionalProperties: s.json() },
);
