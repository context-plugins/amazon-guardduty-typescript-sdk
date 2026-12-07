import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanConditionPairSchema, type ScanConditionPair } from "./scan-condition-pair.js";

export type ScanCondition = {
  /**
   * Represents an mapEqual condition to be applied to a single field when triggering for malware
   * scan.
   */
  mapEquals: ScanConditionPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanConditionSchema: Schema<ScanCondition> = s.object<ScanCondition>(
  {
    mapEquals: s.array(s.lazy(() => scanConditionPairSchema)),
    _keysMap: {
      mapEquals: "MapEquals",
    },
  },
  { additionalProperties: s.json() },
);
