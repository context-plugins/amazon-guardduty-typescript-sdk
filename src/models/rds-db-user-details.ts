import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsDbUserDetails = {
  /** The user name used in the anomalous login attempt. */
  user?: string;
  /** The application name used in the anomalous login attempt. */
  application?: string;
  /** The name of the database instance involved in the anomalous login attempt. */
  database?: string;
  /** The version of the Secure Socket Layer (SSL) used for the network. */
  ssl?: string;
  /** The authentication method used by the user involved in the finding. */
  authMethod?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbUserDetailsSchema: Schema<RdsDbUserDetails> = s.object<RdsDbUserDetails>(
  {
    user: s.optional(s.string()),
    application: s.optional(s.string()),
    database: s.optional(s.string()),
    ssl: s.optional(s.string()),
    authMethod: s.optional(s.string()),
    _keysMap: {
      user: "User",
      application: "Application",
      database: "Database",
      ssl: "Ssl",
      authMethod: "AuthMethod",
    },
  },
  { additionalProperties: s.json() },
);
