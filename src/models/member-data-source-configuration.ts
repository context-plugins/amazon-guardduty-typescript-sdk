import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationsResultSchema,
  type DataSourceConfigurationsResult,
} from "./data-source-configurations-result.js";
import {
  memberFeaturesConfigurationResultSchema,
  type MemberFeaturesConfigurationResult,
} from "./member-features-configuration-result.js";

export type MemberDataSourceConfiguration = {
  /** The account ID for the member account. */
  accountId: string;
  dataSources: DataSourceConfigurationsResult;
  /** Contains information about the status of the features for the member account. */
  features?: MemberFeaturesConfigurationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberDataSourceConfigurationSchema: Schema<MemberDataSourceConfiguration> =
  s.object<MemberDataSourceConfiguration>(
    {
      accountId: s.string(),
      dataSources: dataSourceConfigurationsResultSchema,
      features: s.optional(s.array(s.lazy(() => memberFeaturesConfigurationResultSchema))),
      _keysMap: {
        accountId: "AccountId",
        dataSources: "DataSources",
        features: "Features",
      },
    },
    { additionalProperties: s.json() },
  );
