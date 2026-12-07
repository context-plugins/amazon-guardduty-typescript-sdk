import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the additional configuration that will be configured for the organization. Use one
 * of the following values to configure the feature status for the entire organization: NEW:
 * Indicates that when a new account joins the organization, they will have the additional
 * configuration enabled automatically. ALL: Indicates that all accounts in the organization have
 * the additional configuration enabled automatically. This includes NEW accounts that join the
 * organization and accounts that may have been suspended or removed from the organization in
 * GuardDuty. It may take up to 24 hours to updat
 */
export const AutoEnableOrganizationAdditionalConfiguration = {
  New: "NEW",
  None: "NONE",
  All: "ALL",
} as const;
export type AutoEnableOrganizationAdditionalConfiguration =
  | (typeof AutoEnableOrganizationAdditionalConfiguration)[keyof typeof AutoEnableOrganizationAdditionalConfiguration]
  | (string & {});

export const autoEnableOrganizationAdditionalConfigurationSchema: EnumSchema<AutoEnableOrganizationAdditionalConfiguration> =
  s.enumOf<AutoEnableOrganizationAdditionalConfiguration>(AutoEnableOrganizationAdditionalConfiguration);
