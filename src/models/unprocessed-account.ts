import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedAccount = {
  /** The Amazon Web Services account ID. */
  accountId: string;
  /** A reason why the account hasn't been processed. */
  result: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedAccountSchema: Schema<UnprocessedAccount> = s.object<UnprocessedAccount>(
  {
    accountId: s.string(),
    result: s.string(),
    _keysMap: {
      accountId: "AccountId",
      result: "Result",
    },
  },
  { additionalProperties: s.json() },
);
