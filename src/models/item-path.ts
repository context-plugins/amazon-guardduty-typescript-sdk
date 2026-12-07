import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ItemPath = {
  /** The nested item path where the infected file was found. */
  nestedItemPath?: string;
  /** The hash value of the infected resource. */
  hash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemPathSchema: Schema<ItemPath> = s.object<ItemPath>(
  {
    nestedItemPath: s.optional(s.string()),
    hash: s.optional(s.string()),
    _keysMap: {
      nestedItemPath: "NestedItemPath",
      hash: "Hash",
    },
  },
  { additionalProperties: s.json() },
);
