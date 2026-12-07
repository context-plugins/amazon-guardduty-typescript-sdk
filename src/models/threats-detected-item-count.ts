import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThreatsDetectedItemCount = {
  /** Total number of infected files. */
  files?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const threatsDetectedItemCountSchema: Schema<ThreatsDetectedItemCount> =
  s.object<ThreatsDetectedItemCount>(
    {
      files: s.optional(s.int()),
      _keysMap: {
        files: "Files",
      },
    },
    { additionalProperties: s.json() },
  );
