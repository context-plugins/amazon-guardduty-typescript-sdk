import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoginAttribute = {
  /** Indicates the user name which attempted to log in. */
  user?: string;
  /** Indicates the application name used to attempt log in. */
  application?: string;
  /**
   * Represents the sum of failed (unsuccessful) login attempts made to establish a connection to
   * the database instance.
   */
  failedLoginAttempts?: number;
  /**
   * Represents the sum of successful connections (a correct combination of login attributes) made
   * to the database instance by the actor.
   */
  successfulLoginAttempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loginAttributeSchema: Schema<LoginAttribute> = s.object<LoginAttribute>(
  {
    user: s.optional(s.string()),
    application: s.optional(s.string()),
    failedLoginAttempts: s.optional(s.int()),
    successfulLoginAttempts: s.optional(s.int()),
    _keysMap: {
      user: "User",
      application: "Application",
      failedLoginAttempts: "FailedLoginAttempts",
      successfulLoginAttempts: "SuccessfulLoginAttempts",
    },
  },
  { additionalProperties: s.json() },
);
