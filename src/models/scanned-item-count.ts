import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScannedItemCount = {
  /** Total GB of files scanned for malware. */
  totalGb?: number;
  /** Number of files scanned. */
  files?: number;
  /** Total number of scanned volumes. */
  volumes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scannedItemCountSchema: Schema<ScannedItemCount> = s.object<ScannedItemCount>(
  {
    totalGb: s.optional(s.int()),
    files: s.optional(s.int()),
    volumes: s.optional(s.int()),
    _keysMap: {
      totalGb: "TotalGb",
      files: "Files",
      volumes: "Volumes",
    },
  },
  { additionalProperties: s.json() },
);
