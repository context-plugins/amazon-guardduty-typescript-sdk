import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the guardrail intervened during the model invocation. */
export const GuardrailActionBedrockGuardrailResource = {
  GuardrailIntervened: "GUARDRAIL_INTERVENED",
  None: "NONE",
} as const;
export type GuardrailActionBedrockGuardrailResource =
  | (typeof GuardrailActionBedrockGuardrailResource)[keyof typeof GuardrailActionBedrockGuardrailResource]
  | (string & {});

export const guardrailActionBedrockGuardrailResourceSchema: EnumSchema<GuardrailActionBedrockGuardrailResource> =
  s.enumOf<GuardrailActionBedrockGuardrailResource>(GuardrailActionBedrockGuardrailResource);
