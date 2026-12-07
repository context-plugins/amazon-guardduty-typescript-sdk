import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemDetailsSchema, type ItemDetails } from "./item-details.js";
import { itemPathSchema, type ItemPath } from "./item-path.js";

export type Threat = {
  /** Name of the detected threat that caused GuardDuty to generate this finding. */
  name?: string;
  /** Source of the threat that generated this finding. */
  source?: string;
  /** Information about the nested item path and hash of the protected resource. */
  itemPaths?: ItemPath[];
  /** The number of occurrences of this specific threat detected during the scan. */
  count?: number;
  /** The hash identifier of the detected malware threat. */
  hash?: string;
  /** Detailed information about the detected malware threat. */
  itemDetails?: ItemDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const threatSchema: Schema<Threat> = s.object<Threat>(
  {
    name: s.optional(s.string()),
    source: s.optional(s.string()),
    itemPaths: s.optional(s.array(s.lazy(() => itemPathSchema))),
    count: s.optional(s.int()),
    hash: s.optional(s.string()),
    itemDetails: s.optional(s.array(s.lazy(() => itemDetailsSchema))),
    _keysMap: {
      name: "Name",
      source: "Source",
      itemPaths: "ItemPaths",
      count: "Count",
      hash: "Hash",
      itemDetails: "ItemDetails",
    },
  },
  { additionalProperties: s.json() },
);
