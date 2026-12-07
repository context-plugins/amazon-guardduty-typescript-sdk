import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type GetMembersResponse = {
  /** A list of members. */
  members: Member[];
  /**
   * A list of objects that contain the unprocessed account and a result string that explains why it
   * was unprocessed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMembersResponseSchema: Schema<GetMembersResponse> = s.object<GetMembersResponse>(
  {
    members: s.array(s.lazy(() => memberSchema)),
    unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
    _keysMap: {
      members: "Members",
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
