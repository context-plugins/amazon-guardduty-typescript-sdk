import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the status of the additional configuration that is set for the member account. */
export const StatusMemberAdditionalConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusMemberAdditionalConfigurationResult =
  | (typeof StatusMemberAdditionalConfigurationResult)[keyof typeof StatusMemberAdditionalConfigurationResult]
  | (string & {});

export const statusMemberAdditionalConfigurationResultSchema: EnumSchema<StatusMemberAdditionalConfigurationResult> =
  s.enumOf<StatusMemberAdditionalConfigurationResult>(StatusMemberAdditionalConfigurationResult);
