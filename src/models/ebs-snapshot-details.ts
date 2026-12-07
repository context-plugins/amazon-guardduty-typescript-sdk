import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsSnapshotDetails = {
  /** The Amazon Resource Name (ARN) of the EBS snapshot. */
  snapshotArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSnapshotDetailsSchema: Schema<EbsSnapshotDetails> = s.object<EbsSnapshotDetails>(
  {
    snapshotArn: s.optional(s.string()),
    _keysMap: {
      snapshotArn: "SnapshotArn",
    },
  },
  { additionalProperties: s.json() },
);
