import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type CreateMembersResponse = {
  /**
   * A list of objects that include the accountIds of the unprocessed accounts and a result string
   * that explains why each was unprocessed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMembersResponseSchema: Schema<CreateMembersResponse> = s.object<CreateMembersResponse>(
  {
    unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
    _keysMap: {
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
