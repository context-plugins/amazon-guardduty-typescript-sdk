import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleDefinition = {
  /** The detection logic expression for the rule. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleDefinitionSchema: Schema<RuleDefinition> = s.object<RuleDefinition>(
  {
    expression: s.string(),
    _keysMap: {
      expression: "Expression",
    },
  },
  { additionalProperties: s.json() },
);
