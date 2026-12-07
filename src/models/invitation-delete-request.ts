import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationDeleteRequest = {
  /**
   * A list of account IDs of the Amazon Web Services accounts that sent invitations to the current
   * member account that you want to delete invitations from.
   */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationDeleteRequestSchema: Schema<InvitationDeleteRequest> =
  s.object<InvitationDeleteRequest>(
    {
      accountIds: s.array(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
