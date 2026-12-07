import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameOrganizationFeatureStatisticsSchema,
  type NameOrganizationFeatureStatistics,
} from "./name-organization-feature-statistics.js";
import {
  organizationFeatureStatisticsAdditionalConfigurationSchema,
  type OrganizationFeatureStatisticsAdditionalConfiguration,
} from "./organization-feature-statistics-additional-configuration.js";

export type OrganizationFeatureStatistics = {
  /** Name of the feature. */
  name?: NameOrganizationFeatureStatistics;
  /** Total number of accounts that have enabled a specific feature. */
  enabledAccountsCount?: number;
  /** Name of the additional configuration. */
  additionalConfiguration?: OrganizationFeatureStatisticsAdditionalConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationFeatureStatisticsSchema: Schema<OrganizationFeatureStatistics> =
  s.object<OrganizationFeatureStatistics>(
    {
      name: s.optional(s.lazy(() => nameOrganizationFeatureStatisticsSchema)),
      enabledAccountsCount: s.optional(s.int()),
      additionalConfiguration: s.optional(
        s.array(s.lazy(() => organizationFeatureStatisticsAdditionalConfigurationSchema)),
      ),
      _keysMap: {
        name: "Name",
        enabledAccountsCount: "EnabledAccountsCount",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
