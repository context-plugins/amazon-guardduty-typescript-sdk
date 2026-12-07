import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type UpdateMemberDetectorsResponse = {
  /**
   * A list of member account IDs that were unable to be processed along with an explanation for why
   * they were not processed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMemberDetectorsResponseSchema: Schema<UpdateMemberDetectorsResponse> =
  s.object<UpdateMemberDetectorsResponse>(
    {
      unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
      _keysMap: {
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
