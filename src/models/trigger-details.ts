import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerTypeSchema, type TriggerType } from "./trigger-type.js";

export type TriggerDetails = {
  /** The ID of the GuardDuty finding that triggered the malware scan. */
  guardDutyFindingId?: string;
  /** The description of the scan trigger. */
  description?: string;
  /** Specifies the trigger type that started the malware scan. */
  triggerType?: TriggerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerDetailsSchema: Schema<TriggerDetails> = s.object<TriggerDetails>(
  {
    guardDutyFindingId: s.optional(s.string()),
    description: s.optional(s.string()),
    triggerType: s.optional(s.lazy(() => triggerTypeSchema)),
    _keysMap: {
      guardDutyFindingId: "GuardDutyFindingId",
      description: "Description",
      triggerType: "TriggerType",
    },
  },
  { additionalProperties: s.json() },
);
