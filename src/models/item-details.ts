import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoSchema, type AdditionalInfo } from "./additional-info.js";

export type ItemDetails = {
  /** Amazon Resource Name (ARN) of the resource where the threat was detected. */
  resourceArn?: string;
  /** The path where the threat was detected. */
  itemPath?: string;
  /** The hash value of the infected item. */
  hash?: string;
  additionalInfo?: AdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemDetailsSchema: Schema<ItemDetails> = s.object<ItemDetails>(
  {
    resourceArn: s.optional(s.string()),
    itemPath: s.optional(s.string()),
    hash: s.optional(s.string()),
    additionalInfo: s.optional(s.lazy(() => additionalInfoSchema)),
    _keysMap: {
      resourceArn: "ResourceArn",
      itemPath: "ItemPath",
      hash: "Hash",
      additionalInfo: "AdditionalInfo",
    },
  },
  { additionalProperties: s.json() },
);
