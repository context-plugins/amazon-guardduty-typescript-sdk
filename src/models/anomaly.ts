import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyUnusualSchema, type AnomalyUnusual } from "./anomaly-unusual.js";

export type Anomaly = {
  /** Information about the types of profiles. */
  profiles?: Record<string, unknown>;
  unusual?: AnomalyUnusual;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalySchema: Schema<Anomaly> = s.object<Anomaly>(
  {
    profiles: s.optional(s.record(s.string(), s.unknown())),
    unusual: s.optional(s.lazy(() => anomalyUnusualSchema)),
    _keysMap: {
      profiles: "Profiles",
      unusual: "Unusual",
    },
  },
  { additionalProperties: s.json() },
);
