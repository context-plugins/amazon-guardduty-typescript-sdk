import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchema, type Key } from "./key.js";

export type Indicator = {
  /**
   * Specific indicator keys observed in the attack sequence. For description of the valid values
   * for key, see Attack sequence finding details in the Amazon GuardDuty User Guide.
   */
  key: Key;
  /**
   * Values associated with each indicator key. For example, if the indicator key is
   * SUSPICIOUS_NETWORK, then the value will be the name of the network. If the indicator key is
   * ATTACK_TACTIC, then the value will be one of the MITRE tactics.
   */
  values?: string[];
  /** Title describing the indicator. */
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicatorSchema: Schema<Indicator> = s.object<Indicator>(
  {
    key: keySchema,
    values: s.optional(s.array(s.string())),
    title: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      values: "Values",
      title: "Title",
    },
  },
  { additionalProperties: s.json() },
);
