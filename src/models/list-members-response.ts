import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";

export type ListMembersResponse = {
  /**
   * A list of members. The values for email and invitedAt are available only if the member accounts
   * are added by invitation.
   */
  members?: Member[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMembersResponseSchema: Schema<ListMembersResponse> = s.object<ListMembersResponse>(
  {
    members: s.optional(s.array(s.lazy(() => memberSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      members: "Members",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
