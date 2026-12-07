import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActorProcess = {
  /** The name of the process as it appears in the system. */
  name: string;
  /** The full file path to the process executable on the system. */
  path: string;
  /**
   * The SHA256 hash of the process executable file, which can be used for identification and
   * verification purposes.
   */
  sha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorProcessSchema: Schema<ActorProcess> = s.object<ActorProcess>(
  {
    name: s.string(),
    path: s.string(),
    sha256: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      path: "Path",
      sha256: "Sha256",
    },
  },
  { additionalProperties: s.json() },
);
