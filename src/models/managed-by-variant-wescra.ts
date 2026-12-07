import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates what manages the feature. A value of GUARDDUTY_POLICY means a GuardDuty policy manages
 * the feature.
 */
export const ManagedByVariantWescra = {
  GuarddutyPolicy: "GUARDDUTY_POLICY",
} as const;
export type ManagedByVariantWescra =
  | (typeof ManagedByVariantWescra)[keyof typeof ManagedByVariantWescra]
  | (string & {});

export const managedByVariantWescraSchema: EnumSchema<ManagedByVariantWescra> =
  s.enumOf<ManagedByVariantWescra>(ManagedByVariantWescra);
