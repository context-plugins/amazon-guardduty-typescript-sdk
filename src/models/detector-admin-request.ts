import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationMembersDetectorAdminRequestSchema,
  type AutoEnableOrganizationMembersDetectorAdminRequest,
} from "./auto-enable-organization-members-detector-admin-request.js";
import {
  organizationDataSourceConfigurationsSchema,
  type OrganizationDataSourceConfigurations,
} from "./organization-data-source-configurations.js";
import {
  organizationFeatureConfigurationSchema,
  type OrganizationFeatureConfiguration,
} from "./organization-feature-configuration.js";

export type DetectorAdminRequest = {
  /**
   * Represents whether to automatically enable member accounts in the organization. This applies to
   * only new member accounts, not the existing member accounts. When a new account joins the
   * organization, the chosen features will be enabled for them by default. Even though this is
   * still supported, we recommend using AutoEnableOrganizationMembers to achieve the similar
   * results. You must provide a value for either autoEnableOrganizationMembers or autoEnable.
   */
  autoEnable?: boolean;
  dataSources?: OrganizationDataSourceConfigurations;
  /** A list of features that will be configured for the organization. */
  features?: OrganizationFeatureConfiguration[];
  /**
   * Indicates the auto-enablement configuration of GuardDuty for the member accounts in the
   * organization. You must provide a value for either autoEnableOrganizationMembers or autoEnable.
   * Use one of the following configuration values for autoEnableOrganizationMembers: NEW: Indicates
   * that when a new account joins the organization, they will have GuardDuty enabled automatically.
   * ALL: Indicates that all accounts in the organization have GuardDuty enabled automatically. This
   * includes NEW accounts that join the organization and accounts that may have been suspended or
   * removed from the organization in Gu
   */
  autoEnableOrganizationMembers?: AutoEnableOrganizationMembersDetectorAdminRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorAdminRequestSchema: Schema<DetectorAdminRequest> = s.object<DetectorAdminRequest>(
  {
    autoEnable: s.optional(s.boolean()),
    dataSources: s.optional(s.lazy(() => organizationDataSourceConfigurationsSchema)),
    features: s.optional(s.array(s.lazy(() => organizationFeatureConfigurationSchema))),
    autoEnableOrganizationMembers: s.optional(
      s.lazy(() => autoEnableOrganizationMembersDetectorAdminRequestSchema),
    ),
    _keysMap: {
      autoEnable: "AutoEnable",
      dataSources: "DataSources",
      features: "Features",
      autoEnableOrganizationMembers: "AutoEnableOrganizationMembers",
    },
  },
  { additionalProperties: s.json() },
);
