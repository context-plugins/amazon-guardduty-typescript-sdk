import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySchema, type Anomaly } from "./anomaly.js";
import { sequenceSchema, type Sequence } from "./sequence.js";

export type Detection = {
  anomaly?: Anomaly;
  sequence?: Sequence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionSchema: Schema<Detection> = s.object<Detection>(
  {
    anomaly: s.optional(s.lazy(() => anomalySchema)),
    sequence: s.optional(s.lazy(() => sequenceSchema)),
    _keysMap: {
      anomaly: "Anomaly",
      sequence: "Sequence",
    },
  },
  { additionalProperties: s.json() },
);
