import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentDetails = {
  /** Version of the installed GuardDuty security agent. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentDetailsSchema: Schema<AgentDetails> = s.object<AgentDetails>(
  {
    version: s.optional(s.string()),
    _keysMap: {
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
