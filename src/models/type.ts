import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of content that was filtered by the guardrail. */
export const Type = {
  PromptAttack: "PROMPT_ATTACK",
  Jailbreak: "JAILBREAK",
  Hate: "HATE",
  Insults: "INSULTS",
  Sexual: "SEXUAL",
  Violence: "VIOLENCE",
  Misconduct: "MISCONDUCT",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
