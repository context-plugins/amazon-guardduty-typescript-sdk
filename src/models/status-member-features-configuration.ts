import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the feature. */
export const StatusMemberFeaturesConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusMemberFeaturesConfiguration =
  | (typeof StatusMemberFeaturesConfiguration)[keyof typeof StatusMemberFeaturesConfiguration]
  | (string & {});

export const statusMemberFeaturesConfigurationSchema: EnumSchema<StatusMemberFeaturesConfiguration> =
  s.enumOf<StatusMemberFeaturesConfiguration>(StatusMemberFeaturesConfiguration);
