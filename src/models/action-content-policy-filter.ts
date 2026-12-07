import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken by the guardrail filter. */
export const ActionContentPolicyFilter = {
  Blocked: "BLOCKED",
  None: "NONE",
} as const;
export type ActionContentPolicyFilter =
  | (typeof ActionContentPolicyFilter)[keyof typeof ActionContentPolicyFilter]
  | (string & {});

export const actionContentPolicyFilterSchema: EnumSchema<ActionContentPolicyFilter> =
  s.enumOf<ActionContentPolicyFilter>(ActionContentPolicyFilter);
