import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the additional configuration. */
export const StatusMemberAdditionalConfiguration = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusMemberAdditionalConfiguration =
  | (typeof StatusMemberAdditionalConfiguration)[keyof typeof StatusMemberAdditionalConfiguration]
  | (string & {});

export const statusMemberAdditionalConfigurationSchema: EnumSchema<StatusMemberAdditionalConfiguration> =
  s.enumOf<StatusMemberAdditionalConfiguration>(StatusMemberAdditionalConfiguration);
