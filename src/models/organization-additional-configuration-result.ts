import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationAdditionalConfigurationResultSchema,
  type AutoEnableOrganizationAdditionalConfigurationResult,
} from "./auto-enable-organization-additional-configuration-result.js";
import {
  nameOrganizationAdditionalConfigurationResultSchema,
  type NameOrganizationAdditionalConfigurationResult,
} from "./name-organization-additional-configuration-result.js";

export type OrganizationAdditionalConfigurationResult = {
  /**
   * The name of the additional configuration that is configured for the member accounts within the
   * organization. These values are applicable to only Runtime Monitoring protection plan.
   */
  name?: NameOrganizationAdditionalConfigurationResult;
  /**
   * Describes the status of the additional configuration that is configured for the member accounts
   * within the organization. One of the following values is the status for the entire organization:
   * NEW: Indicates that when a new account joins the organization, they will have the additional
   * configuration enabled automatically. ALL: Indicates that all accounts in the organization have
   * the additional configuration enabled automatically. This includes NEW accounts that join the
   * organization and accounts that may have been suspended or removed from the organization in
   * GuardDuty. It may take up to 24 hour
   */
  autoEnable?: AutoEnableOrganizationAdditionalConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationAdditionalConfigurationResultSchema: Schema<OrganizationAdditionalConfigurationResult> =
  s.object<OrganizationAdditionalConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameOrganizationAdditionalConfigurationResultSchema)),
      autoEnable: s.optional(s.lazy(() => autoEnableOrganizationAdditionalConfigurationResultSchema)),
      _keysMap: {
        name: "Name",
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
