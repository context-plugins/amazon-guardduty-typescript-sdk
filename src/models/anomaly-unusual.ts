import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyObjectSchema, type AnomalyObject } from "./anomaly-object.js";

export type AnomalyUnusual = {
  /** The behavior of the anomalous activity that caused GuardDuty to generate the finding. */
  behavior?: Record<string, AnomalyObject>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyUnusualSchema: Schema<AnomalyUnusual> = s.object<AnomalyUnusual>(
  {
    behavior: s.optional(
      s.record(
        s.string(),
        s.lazy(() => anomalyObjectSchema),
      ),
    ),
    _keysMap: {
      behavior: "Behavior",
    },
  },
  { additionalProperties: s.json() },
);
