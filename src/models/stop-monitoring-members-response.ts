import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type StopMonitoringMembersResponse = {
  /**
   * A list of objects that contain an accountId for each account that could not be processed, and a
   * result string that indicates why the account was not processed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopMonitoringMembersResponseSchema: Schema<StopMonitoringMembersResponse> =
  s.object<StopMonitoringMembersResponse>(
    {
      unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
      _keysMap: {
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
