import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invitationSchema, type Invitation } from "./invitation.js";

export type ListInvitationsResponse = {
  /** A list of invitation descriptions. */
  invitations?: Invitation[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvitationsResponseSchema: Schema<ListInvitationsResponse> =
  s.object<ListInvitationsResponse>(
    {
      invitations: s.optional(s.array(s.lazy(() => invitationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        invitations: "Invitations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
