import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPathSchema, type HostPath } from "./host-path.js";

export type Volume = {
  /** Volume name. */
  name?: string;
  hostPath?: HostPath;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeSchema: Schema<Volume> = s.object<Volume>(
  {
    name: s.optional(s.string()),
    hostPath: s.optional(s.lazy(() => hostPathSchema)),
    _keysMap: {
      name: "Name",
      hostPath: "HostPath",
    },
  },
  { additionalProperties: s.json() },
);
