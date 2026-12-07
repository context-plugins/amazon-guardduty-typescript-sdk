import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanConditionSchema, type ScanCondition } from "./scan-condition.js";

export type ScanResourceCriteria = {
  /** Represents condition that when matched will allow a malware scan for a certain resource. */
  include?: Record<string, ScanCondition>;
  /** Represents condition that when matched will prevent a malware scan for a certain resource. */
  exclude?: Record<string, ScanCondition>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResourceCriteriaSchema: Schema<ScanResourceCriteria> = s.object<ScanResourceCriteria>(
  {
    include: s.optional(
      s.record(
        s.string(),
        s.lazy(() => scanConditionSchema),
      ),
    ),
    exclude: s.optional(
      s.record(
        s.string(),
        s.lazy(() => scanConditionSchema),
      ),
    ),
    _keysMap: {
      include: "Include",
      exclude: "Exclude",
    },
  },
  { additionalProperties: s.json() },
);
