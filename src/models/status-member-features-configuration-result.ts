import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the status of the feature that is enabled for the detector. */
export const StatusMemberFeaturesConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusMemberFeaturesConfigurationResult =
  | (typeof StatusMemberFeaturesConfigurationResult)[keyof typeof StatusMemberFeaturesConfigurationResult]
  | (string & {});

export const statusMemberFeaturesConfigurationResultSchema: EnumSchema<StatusMemberFeaturesConfigurationResult> =
  s.enumOf<StatusMemberFeaturesConfigurationResult>(StatusMemberFeaturesConfigurationResult);
