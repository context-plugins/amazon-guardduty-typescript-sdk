import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockGuardrail = {
  /** The ARN of the Bedrock guardrail. */
  arn?: string;
  /** The version of the Bedrock guardrail. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockGuardrailSchema: Schema<BedrockGuardrail> = s.object<BedrockGuardrail>(
  {
    arn: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
