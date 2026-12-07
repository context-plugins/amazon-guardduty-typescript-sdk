import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionContentPolicyFilterSchema,
  type ActionContentPolicyFilter,
} from "./action-content-policy-filter.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import { typeSchema, type Type } from "./type.js";

export type ContentPolicyFilter = {
  /** The type of content that was filtered by the guardrail. */
  type?: Type;
  /** The confidence level that the content matched the filter. */
  confidence?: Confidence;
  /** The action taken by the guardrail filter. */
  action?: ActionContentPolicyFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentPolicyFilterSchema: Schema<ContentPolicyFilter> = s.object<ContentPolicyFilter>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    confidence: s.optional(s.lazy(() => confidenceSchema)),
    action: s.optional(s.lazy(() => actionContentPolicyFilterSchema)),
    _keysMap: {
      type: "Type",
      confidence: "Confidence",
      action: "Action",
    },
  },
  { additionalProperties: s.json() },
);
