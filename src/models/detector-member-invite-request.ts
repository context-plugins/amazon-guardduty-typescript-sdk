import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorMemberInviteRequest = {
  /** A list of account IDs of the accounts that you want to invite to GuardDuty as members. */
  accountIds: string[];
  /**
   * A Boolean value that specifies whether you want to disable email notification to the accounts
   * that you are inviting to GuardDuty as members.
   */
  disableEmailNotification?: boolean;
  /**
   * The invitation message that you want to send to the accounts that you're inviting to GuardDuty
   * as members.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMemberInviteRequestSchema: Schema<DetectorMemberInviteRequest> =
  s.object<DetectorMemberInviteRequest>(
    {
      accountIds: s.array(s.string()),
      disableEmailNotification: s.optional(s.boolean()),
      message: s.optional(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
        disableEmailNotification: "DisableEmailNotification",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
