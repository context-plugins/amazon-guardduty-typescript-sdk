import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailActionBedrockGuardrailResourceSchema,
  type GuardrailActionBedrockGuardrailResource,
} from "./guardrail-action-bedrock-guardrail-resource.js";
import { guardrailSourceSchema, type GuardrailSource } from "./guardrail-source.js";

export type BedrockGuardrailResource = {
  /**
   * The version of the Amazon Bedrock guardrail. Valid values are a numeric version, DRAFT, or
   * ENFORCED.
   */
  version?: string;
  /** Indicates whether the guardrail intervened during the model invocation. */
  guardrailAction?: GuardrailActionBedrockGuardrailResource;
  /** Indicates whether the guardrail was applied on the input or output of the model invocation. */
  guardrailSource?: GuardrailSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockGuardrailResourceSchema: Schema<BedrockGuardrailResource> =
  s.object<BedrockGuardrailResource>(
    {
      version: s.optional(s.string()),
      guardrailAction: s.optional(s.lazy(() => guardrailActionBedrockGuardrailResourceSchema)),
      guardrailSource: s.optional(s.lazy(() => guardrailSourceSchema)),
      _keysMap: {
        version: "Version",
        guardrailAction: "GuardrailAction",
        guardrailSource: "GuardrailSource",
      },
    },
    { additionalProperties: s.json() },
  );
