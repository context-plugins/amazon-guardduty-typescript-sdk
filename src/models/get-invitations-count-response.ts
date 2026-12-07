import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInvitationsCountResponse = {
  /** The number of received invitations. */
  invitationsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvitationsCountResponseSchema: Schema<GetInvitationsCountResponse> =
  s.object<GetInvitationsCountResponse>(
    {
      invitationsCount: s.optional(s.int()),
      _keysMap: {
        invitationsCount: "InvitationsCount",
      },
    },
    { additionalProperties: s.json() },
  );
