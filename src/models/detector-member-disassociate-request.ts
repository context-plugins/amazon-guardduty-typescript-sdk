import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorMemberDisassociateRequest = {
  /**
   * A list of account IDs of the GuardDuty member accounts that you want to disassociate from the
   * administrator account.
   */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMemberDisassociateRequestSchema: Schema<DetectorMemberDisassociateRequest> =
  s.object<DetectorMemberDisassociateRequest>(
    {
      accountIds: s.array(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
