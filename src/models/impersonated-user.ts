import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImpersonatedUser = {
  /** Information about the username that was being impersonated. */
  username?: string;
  /** The group to which the user name belongs. */
  groups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const impersonatedUserSchema: Schema<ImpersonatedUser> = s.object<ImpersonatedUser>(
  {
    username: s.optional(s.string()),
    groups: s.optional(s.array(s.string())),
    _keysMap: {
      username: "Username",
      groups: "Groups",
    },
  },
  { additionalProperties: s.json() },
);
