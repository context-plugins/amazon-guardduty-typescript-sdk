import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Invitation = {
  /** The ID of the account that the invitation was sent from. */
  accountId?: string;
  /**
   * The ID of the invitation. This value is used to validate the inviter account to the member
   * account.
   */
  invitationId?: string;
  /** The status of the relationship between the inviter and invitee accounts. */
  relationshipStatus?: string;
  /** The timestamp when the invitation was sent. */
  invitedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationSchema: Schema<Invitation> = s.object<Invitation>(
  {
    accountId: s.optional(s.string()),
    invitationId: s.optional(s.string()),
    relationshipStatus: s.optional(s.string()),
    invitedAt: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      invitationId: "InvitationId",
      relationshipStatus: "RelationshipStatus",
      invitedAt: "InvitedAt",
    },
  },
  { additionalProperties: s.json() },
);
