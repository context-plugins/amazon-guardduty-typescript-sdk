import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEnableOrganizationMembersSchema,
  type AutoEnableOrganizationMembers,
} from "./auto-enable-organization-members.js";
import {
  organizationDataSourceConfigurationsResultSchema,
  type OrganizationDataSourceConfigurationsResult,
} from "./organization-data-source-configurations-result.js";
import {
  organizationFeatureConfigurationResultSchema,
  type OrganizationFeatureConfigurationResult,
} from "./organization-feature-configuration-result.js";

export type DescribeOrganizationConfigurationResponse = {
  /**
   * Indicates whether GuardDuty is automatically enabled for accounts added to the organization.
   * Even though this is still supported, we recommend using AutoEnableOrganizationMembers to
   * achieve the similar results.
   */
  autoEnable?: boolean;
  /**
   * Indicates whether the maximum number of allowed member accounts are already associated with the
   * delegated administrator account for your organization.
   */
  memberAccountLimitReached: boolean;
  dataSources?: OrganizationDataSourceConfigurationsResult;
  /** A list of features that are configured for this organization. */
  features?: OrganizationFeatureConfigurationResult[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /**
   * Indicates the auto-enablement configuration of GuardDuty or any of the corresponding protection
   * plans for the member accounts in the organization. NEW: Indicates that when a new account joins
   * the organization, they will have GuardDuty or any of the corresponding protection plans enabled
   * automatically. ALL: Indicates that all accounts in the organization have GuardDuty and any of
   * the corresponding protection plans enabled automatically. This includes NEW accounts that join
   * the organization and accounts that may have been suspended or removed from the organization in
   * GuardDuty. NONE: Indicates t
   */
  autoEnableOrganizationMembers?: AutoEnableOrganizationMembers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigurationResponseSchema: Schema<DescribeOrganizationConfigurationResponse> =
  s.object<DescribeOrganizationConfigurationResponse>(
    {
      autoEnable: s.optional(s.boolean()),
      memberAccountLimitReached: s.boolean(),
      dataSources: s.optional(s.lazy(() => organizationDataSourceConfigurationsResultSchema)),
      features: s.optional(s.array(s.lazy(() => organizationFeatureConfigurationResultSchema))),
      nextToken: s.optional(s.string()),
      autoEnableOrganizationMembers: s.optional(s.lazy(() => autoEnableOrganizationMembersSchema)),
      _keysMap: {
        autoEnable: "AutoEnable",
        memberAccountLimitReached: "MemberAccountLimitReached",
        dataSources: "DataSources",
        features: "Features",
        nextToken: "NextToken",
        autoEnableOrganizationMembers: "AutoEnableOrganizationMembers",
      },
    },
    { additionalProperties: s.json() },
  );
