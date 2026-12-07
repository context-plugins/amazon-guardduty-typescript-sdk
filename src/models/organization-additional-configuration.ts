import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationAdditionalConfigurationSchema,
  type AutoEnableOrganizationAdditionalConfiguration,
} from "./auto-enable-organization-additional-configuration.js";
import {
  nameOrganizationAdditionalConfigurationSchema,
  type NameOrganizationAdditionalConfiguration,
} from "./name-organization-additional-configuration.js";

export type OrganizationAdditionalConfiguration = {
  /**
   * The name of the additional configuration that will be configured for the organization. These
   * values are applicable to only Runtime Monitoring protection plan.
   */
  name?: NameOrganizationAdditionalConfiguration;
  /**
   * The status of the additional configuration that will be configured for the organization. Use
   * one of the following values to configure the feature status for the entire organization: NEW:
   * Indicates that when a new account joins the organization, they will have the additional
   * configuration enabled automatically. ALL: Indicates that all accounts in the organization have
   * the additional configuration enabled automatically. This includes NEW accounts that join the
   * organization and accounts that may have been suspended or removed from the organization in
   * GuardDuty. It may take up to 24 hours to updat
   */
  autoEnable?: AutoEnableOrganizationAdditionalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationAdditionalConfigurationSchema: Schema<OrganizationAdditionalConfiguration> =
  s.object<OrganizationAdditionalConfiguration>(
    {
      name: s.optional(s.lazy(() => nameOrganizationAdditionalConfigurationSchema)),
      autoEnable: s.optional(s.lazy(() => autoEnableOrganizationAdditionalConfigurationSchema)),
      _keysMap: {
        name: "Name",
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
