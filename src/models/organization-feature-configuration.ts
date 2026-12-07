import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationFeatureConfigurationSchema,
  type AutoEnableOrganizationFeatureConfiguration,
} from "./auto-enable-organization-feature-configuration.js";
import {
  nameOrganizationFeatureConfigurationSchema,
  type NameOrganizationFeatureConfiguration,
} from "./name-organization-feature-configuration.js";
import {
  organizationAdditionalConfigurationSchema,
  type OrganizationAdditionalConfiguration,
} from "./organization-additional-configuration.js";

export type OrganizationFeatureConfiguration = {
  /** The name of the feature that will be configured for the organization. */
  name?: NameOrganizationFeatureConfiguration;
  /**
   * Describes the status of the feature that is configured for the member accounts within the
   * organization. One of the following values is the status for the entire organization: NEW:
   * Indicates that when a new account joins the organization, they will have the feature enabled
   * automatically. ALL: Indicates that all accounts in the organization have the feature enabled
   * automatically. This includes NEW accounts that join the organization and accounts that may have
   * been suspended or removed from the organization in GuardDuty. It may take up to 24 hours to
   * update the configuration for all the member ac
   */
  autoEnable?: AutoEnableOrganizationFeatureConfiguration;
  /** The additional information that will be configured for the organization. */
  additionalConfiguration?: OrganizationAdditionalConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationFeatureConfigurationSchema: Schema<OrganizationFeatureConfiguration> =
  s.object<OrganizationFeatureConfiguration>(
    {
      name: s.optional(s.lazy(() => nameOrganizationFeatureConfigurationSchema)),
      autoEnable: s.optional(s.lazy(() => autoEnableOrganizationFeatureConfigurationSchema)),
      additionalConfiguration: s.optional(s.array(s.lazy(() => organizationAdditionalConfigurationSchema))),
      _keysMap: {
        name: "Name",
        autoEnable: "AutoEnable",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
