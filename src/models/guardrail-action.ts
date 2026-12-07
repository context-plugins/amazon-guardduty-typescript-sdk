import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the guardrail intervened or not. */
export const GuardrailAction = {
  GuardrailIntervened: "GUARDRAIL_INTERVENED",
  None: "NONE",
} as const;
export type GuardrailAction = (typeof GuardrailAction)[keyof typeof GuardrailAction] | (string & {});

export const guardrailActionSchema: EnumSchema<GuardrailAction> = s.enumOf<GuardrailAction>(GuardrailAction);
