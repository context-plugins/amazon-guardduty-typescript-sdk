import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelDetail = {
  /** The identifier of the AI model. */
  modelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelDetailSchema: Schema<ModelDetail> = s.object<ModelDetail>(
  {
    modelId: s.optional(s.string()),
    _keysMap: {
      modelId: "ModelId",
    },
  },
  { additionalProperties: s.json() },
);
