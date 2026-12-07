import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeMount = {
  /** Volume mount name. */
  name?: string;
  /** Volume mount path. */
  mountPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeMountSchema: Schema<VolumeMount> = s.object<VolumeMount>(
  {
    name: s.optional(s.string()),
    mountPath: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      mountPath: "MountPath",
    },
  },
  { additionalProperties: s.json() },
);
