import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the trigger type that started the malware scan. */
export const TriggerType = {
  Backup: "BACKUP",
  Guardduty: "GUARDDUTY",
} as const;
export type TriggerType = (typeof TriggerType)[keyof typeof TriggerType] | (string & {});

export const triggerTypeSchema: EnumSchema<TriggerType> = s.enumOf<TriggerType>(TriggerType);
