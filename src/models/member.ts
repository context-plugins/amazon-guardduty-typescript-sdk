import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Member = {
  /** The ID of the member account. */
  accountId: string;
  /** The detector ID of the member account. */
  detectorId?: string;
  /** The administrator account ID. */
  masterId: string;
  /** The email address of the member account. */
  email: string;
  /** The status of the relationship between the member and the administrator. */
  relationshipStatus: string;
  /** The timestamp when the invitation was sent. */
  invitedAt?: string;
  /** The last-updated timestamp of the member. */
  updatedAt: string;
  /** The administrator account ID. */
  administratorId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSchema: Schema<Member> = s.object<Member>(
  {
    accountId: s.string(),
    detectorId: s.optional(s.string()),
    masterId: s.string(),
    email: s.string(),
    relationshipStatus: s.string(),
    invitedAt: s.optional(s.string()),
    updatedAt: s.string(),
    administratorId: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      detectorId: "DetectorId",
      masterId: "MasterId",
      email: "Email",
      relationshipStatus: "RelationshipStatus",
      invitedAt: "InvitedAt",
      updatedAt: "UpdatedAt",
      administratorId: "AdministratorId",
    },
  },
  { additionalProperties: s.json() },
);
