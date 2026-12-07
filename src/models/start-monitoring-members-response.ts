import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type StartMonitoringMembersResponse = {
  /**
   * A list of objects that contain the unprocessed account and a result string that explains why it
   * was unprocessed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMonitoringMembersResponseSchema: Schema<StartMonitoringMembersResponse> =
  s.object<StartMonitoringMembersResponse>(
    {
      unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
      _keysMap: {
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
