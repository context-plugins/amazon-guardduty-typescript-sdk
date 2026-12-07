import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorProcessSchema, type ActorProcess } from "./actor-process.js";
import { sessionSchema, type Session } from "./session.js";
import { userSchema, type User } from "./user.js";

export type Actor = {
  /** ID of the threat actor. */
  id: string;
  user?: User;
  session?: Session;
  process?: ActorProcess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorSchema: Schema<Actor> = s.object<Actor>(
  {
    id: s.string(),
    user: s.optional(s.lazy(() => userSchema)),
    session: s.optional(s.lazy(() => sessionSchema)),
    process: s.optional(s.lazy(() => actorProcessSchema)),
    _keysMap: {
      id: "Id",
      user: "User",
      session: "Session",
      process: "Process",
    },
  },
  { additionalProperties: s.json() },
);
