import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Administrator = {
  /** The ID of the account used as the administrator account. */
  accountId?: string;
  /** The value that is used to validate the administrator account to the member account. */
  invitationId?: string;
  /** The status of the relationship between the administrator and member accounts. */
  relationshipStatus?: string;
  /** The timestamp when the invitation was sent. */
  invitedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const administratorSchema: Schema<Administrator> = s.object<Administrator>(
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
