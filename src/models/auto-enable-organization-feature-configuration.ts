import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the status of the feature that is configured for the member accounts within the
 * organization. One of the following values is the status for the entire organization: NEW:
 * Indicates that when a new account joins the organization, they will have the feature enabled
 * automatically. ALL: Indicates that all accounts in the organization have the feature enabled
 * automatically. This includes NEW accounts that join the organization and accounts that may have
 * been suspended or removed from the organization in GuardDuty. It may take up to 24 hours to
 * update the configuration for all the member ac
 */
export const AutoEnableOrganizationFeatureConfiguration = {
  New: "NEW",
  None: "NONE",
  All: "ALL",
} as const;
export type AutoEnableOrganizationFeatureConfiguration =
  | (typeof AutoEnableOrganizationFeatureConfiguration)[keyof typeof AutoEnableOrganizationFeatureConfiguration]
  | (string & {});

export const autoEnableOrganizationFeatureConfigurationSchema: EnumSchema<AutoEnableOrganizationFeatureConfiguration> =
  s.enumOf<AutoEnableOrganizationFeatureConfiguration>(AutoEnableOrganizationFeatureConfiguration);
