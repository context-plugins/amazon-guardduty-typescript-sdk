import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates what manages the feature. A value of GUARDDUTY_POLICY means a GuardDuty policy manages
 * the feature.
 */
export const ManagedByMemberFeaturesConfigurationResult = {
  GuarddutyPolicy: "GUARDDUTY_POLICY",
} as const;
export type ManagedByMemberFeaturesConfigurationResult =
  | (typeof ManagedByMemberFeaturesConfigurationResult)[keyof typeof ManagedByMemberFeaturesConfigurationResult]
  | (string & {});

export const managedByMemberFeaturesConfigurationResultSchema: EnumSchema<ManagedByMemberFeaturesConfigurationResult> =
  s.enumOf<ManagedByMemberFeaturesConfigurationResult>(ManagedByMemberFeaturesConfigurationResult);
