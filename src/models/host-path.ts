import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostPath = {
  /** Path of the file or directory on the host that the volume maps to. */
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostPathSchema: Schema<HostPath> = s.object<HostPath>(
  {
    path: s.optional(s.string()),
    _keysMap: {
      path: "Path",
    },
  },
  { additionalProperties: s.json() },
);
