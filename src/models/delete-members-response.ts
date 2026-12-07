import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type DeleteMembersResponse = {
  /** The accounts that could not be processed. */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMembersResponseSchema: Schema<DeleteMembersResponse> = s.object<DeleteMembersResponse>(
  {
    unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
    _keysMap: {
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
