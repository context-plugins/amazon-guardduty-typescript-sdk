import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountFreeTrialInfoSchema, type AccountFreeTrialInfo } from "./account-free-trial-info.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type GetRemainingFreeTrialDaysResponse = {
  /** The member accounts which were included in a request and were processed successfully. */
  accounts?: AccountFreeTrialInfo[];
  /**
   * The member account that was included in a request but for which the request could not be
   * processed.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRemainingFreeTrialDaysResponseSchema: Schema<GetRemainingFreeTrialDaysResponse> =
  s.object<GetRemainingFreeTrialDaysResponse>(
    {
      accounts: s.optional(s.array(s.lazy(() => accountFreeTrialInfoSchema))),
      unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
      _keysMap: {
        accounts: "Accounts",
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
