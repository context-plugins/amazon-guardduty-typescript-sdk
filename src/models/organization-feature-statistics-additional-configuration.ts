import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameOrganizationFeatureStatisticsAdditionalConfigurationSchema,
  type NameOrganizationFeatureStatisticsAdditionalConfiguration,
} from "./name-organization-feature-statistics-additional-configuration.js";

export type OrganizationFeatureStatisticsAdditionalConfiguration = {
  /** Name of the additional configuration within a feature. */
  name?: NameOrganizationFeatureStatisticsAdditionalConfiguration;
  /** Total number of accounts that have enabled the additional configuration. */
  enabledAccountsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationFeatureStatisticsAdditionalConfigurationSchema: Schema<OrganizationFeatureStatisticsAdditionalConfiguration> =
  s.object<OrganizationFeatureStatisticsAdditionalConfiguration>(
    {
      name: s.optional(s.lazy(() => nameOrganizationFeatureStatisticsAdditionalConfigurationSchema)),
      enabledAccountsCount: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        enabledAccountsCount: "EnabledAccountsCount",
      },
    },
    { additionalProperties: s.json() },
  );
