import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates what manages the additional configuration. A value of GUARDDUTY_POLICY means a
 * GuardDuty policy manages the additional configuration.
 */
export const ManagedBy = {
  GuarddutyPolicy: "GUARDDUTY_POLICY",
} as const;
export type ManagedBy = (typeof ManagedBy)[keyof typeof ManagedBy] | (string & {});

export const managedBySchema: EnumSchema<ManagedBy> = s.enumOf<ManagedBy>(ManagedBy);
