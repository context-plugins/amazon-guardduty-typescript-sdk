import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemDetailsSchema, type ItemDetails } from "./item-details.js";
import { sourceSchema, type Source } from "./source.js";

export type ScanResultThreat = {
  /** The name of the detected threat. */
  name?: string;
  /** The source that detected this threat. */
  source?: Source;
  /** The number of instances of this threat that were detected. */
  count?: number;
  /** The hash value associated with the detected threat. */
  hash?: string;
  /** Additional information about where this threat was detected. */
  itemDetails?: ItemDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResultThreatSchema: Schema<ScanResultThreat> = s.object<ScanResultThreat>(
  {
    name: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    count: s.optional(s.int()),
    hash: s.optional(s.string()),
    itemDetails: s.optional(s.array(s.lazy(() => itemDetailsSchema))),
    _keysMap: {
      name: "Name",
      source: "Source",
      count: "Count",
      hash: "Hash",
      itemDetails: "ItemDetails",
    },
  },
  { additionalProperties: s.json() },
);
