import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockGuardrailSchema, type BedrockGuardrail } from "./bedrock-guardrail.js";
import { contentPolicyFilterSchema, type ContentPolicyFilter } from "./content-policy-filter.js";
import { guardrailActionSchema, type GuardrailAction } from "./guardrail-action.js";
import { guardrailSourceSchema, type GuardrailSource } from "./guardrail-source.js";

export type BedrockGuardrailDetails = {
  /**
   * The ARN of the Bedrock guardrail. This field is deprecated. Use the guardrails list instead.
   */
  guardrailArn?: string;
  /**
   * The version of the Bedrock guardrail. This field is deprecated. Use the guardrails list
   * instead.
   */
  guardrailVersion?: string;
  /** The list of Bedrock guardrails associated with the finding. */
  guardrails?: BedrockGuardrail[];
  /** Indicates whether the guardrail intervened or not. */
  guardrailAction?: GuardrailAction;
  /** Indicates whether the guardrail was applied on the input or output of the model invocation. */
  guardrailSource?: GuardrailSource;
  /** The list of content policy filters that matched during the guardrail evaluation. */
  contentPolicyFilters?: ContentPolicyFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockGuardrailDetailsSchema: Schema<BedrockGuardrailDetails> =
  s.object<BedrockGuardrailDetails>(
    {
      guardrailArn: s.optional(s.string()),
      guardrailVersion: s.optional(s.string()),
      guardrails: s.optional(s.array(s.lazy(() => bedrockGuardrailSchema))),
      guardrailAction: s.optional(s.lazy(() => guardrailActionSchema)),
      guardrailSource: s.optional(s.lazy(() => guardrailSourceSchema)),
      contentPolicyFilters: s.optional(s.array(s.lazy(() => contentPolicyFilterSchema))),
      _keysMap: {
        guardrailArn: "GuardrailArn",
        guardrailVersion: "GuardrailVersion",
        guardrails: "Guardrails",
        guardrailAction: "GuardrailAction",
        guardrailSource: "GuardrailSource",
        contentPolicyFilters: "ContentPolicyFilters",
      },
    },
    { additionalProperties: s.json() },
  );
