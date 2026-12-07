import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the guardrail was applied on the input or output of the model invocation. */
export const GuardrailSource = {
  Input: "INPUT",
  Output: "OUTPUT",
} as const;
export type GuardrailSource = (typeof GuardrailSource)[keyof typeof GuardrailSource] | (string & {});

export const guardrailSourceSchema: EnumSchema<GuardrailSource> = s.enumOf<GuardrailSource>(GuardrailSource);
