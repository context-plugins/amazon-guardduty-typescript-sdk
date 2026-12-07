import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountDetailSchema, type AccountDetail } from "./account-detail.js";

export type DetectorMemberRequest = {
  /**
   * A list of account ID and email address pairs of the accounts that you want to associate with
   * the GuardDuty administrator account.
   */
  accountDetails: AccountDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMemberRequestSchema: Schema<DetectorMemberRequest> = s.object<DetectorMemberRequest>(
  {
    accountDetails: s.array(s.lazy(() => accountDetailSchema)),
    _keysMap: {
      accountDetails: "AccountDetails",
    },
  },
  { additionalProperties: s.json() },
);
