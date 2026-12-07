import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoEnableSchema, type AutoEnable } from "./auto-enable.js";
import {
  nameOrganizationFeatureConfigurationResultSchema,
  type NameOrganizationFeatureConfigurationResult,
} from "./name-organization-feature-configuration-result.js";
import {
  organizationAdditionalConfigurationResultSchema,
  type OrganizationAdditionalConfigurationResult,
} from "./organization-additional-configuration-result.js";

export type OrganizationFeatureConfigurationResultAmazonGuardDutyDetectorApi = {
  /** The name of the feature that is configured for the member accounts within the organization. */
  name?: NameOrganizationFeatureConfigurationResult;
  /**
   * Describes the status of the feature that is configured for the member accounts within the
   * organization. NEW: Indicates that when a new account joins the organization, they will have the
   * feature enabled automatically. ALL: Indicates that all accounts in the organization have the
   * feature enabled automatically. This includes NEW accounts that join the organization and
   * accounts that may have been suspended or removed from the organization in GuardDuty. NONE:
   * Indicates that the feature will not be automatically enabled for any account in the
   * organization. In this case, each account will be managed
   */
  autoEnable?: AutoEnable;
  /**
   * The additional configuration that is configured for the member accounts within the
   * organization.
   */
  additionalConfiguration?: OrganizationAdditionalConfigurationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationFeatureConfigurationResultAmazonGuardDutyDetectorApiSchema: Schema<OrganizationFeatureConfigurationResultAmazonGuardDutyDetectorApi> =
  s.object<OrganizationFeatureConfigurationResultAmazonGuardDutyDetectorApi>(
    {
      name: s.optional(s.lazy(() => nameOrganizationFeatureConfigurationResultSchema)),
      autoEnable: s.optional(s.lazy(() => autoEnableSchema)),
      additionalConfiguration: s.optional(
        s.array(s.lazy(() => organizationAdditionalConfigurationResultSchema)),
      ),
      _keysMap: {
        name: "Name",
        autoEnable: "AutoEnable",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
