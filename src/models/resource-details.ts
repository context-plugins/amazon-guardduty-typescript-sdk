import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceDetails = {
  /** Instance ARN that was scanned in the scan entry. */
  instanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    instanceArn: s.optional(s.string()),
    _keysMap: {
      instanceArn: "InstanceArn",
    },
  },
  { additionalProperties: s.json() },
);
