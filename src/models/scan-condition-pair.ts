import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanConditionPair = {
  /** Represents the key in the map condition. */
  key: string;
  /**
   * Represents optional value in the map condition. If not specified, only the key will be matched.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanConditionPairSchema: Schema<ScanConditionPair> = s.object<ScanConditionPair>(
  {
    key: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
