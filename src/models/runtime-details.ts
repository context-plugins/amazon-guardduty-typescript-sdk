import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processDetailsSchema, type ProcessDetails } from "./process-details.js";
import { runtimeContextSchema, type RuntimeContext } from "./runtime-context.js";

export type RuntimeDetails = {
  process?: ProcessDetails;
  context?: RuntimeContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeDetailsSchema: Schema<RuntimeDetails> = s.object<RuntimeDetails>(
  {
    process: s.optional(s.lazy(() => processDetailsSchema)),
    context: s.optional(s.lazy(() => runtimeContextSchema)),
    _keysMap: {
      process: "Process",
      context: "Context",
    },
  },
  { additionalProperties: s.json() },
);
