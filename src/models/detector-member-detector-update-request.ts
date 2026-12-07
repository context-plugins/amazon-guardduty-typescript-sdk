import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationsSchema,
  type DataSourceConfigurations,
} from "./data-source-configurations.js";
import {
  memberFeaturesConfigurationSchema,
  type MemberFeaturesConfiguration,
} from "./member-features-configuration.js";

export type DetectorMemberDetectorUpdateRequest = {
  /** A list of member account IDs to be updated. */
  accountIds: string[];
  dataSources?: DataSourceConfigurations;
  /** A list of features that will be updated for the specified member accounts. */
  features?: MemberFeaturesConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMemberDetectorUpdateRequestSchema: Schema<DetectorMemberDetectorUpdateRequest> =
  s.object<DetectorMemberDetectorUpdateRequest>(
    {
      accountIds: s.array(s.string()),
      dataSources: s.optional(s.lazy(() => dataSourceConfigurationsSchema)),
      features: s.optional(s.array(s.lazy(() => memberFeaturesConfigurationSchema))),
      _keysMap: {
        accountIds: "AccountIds",
        dataSources: "DataSources",
        features: "Features",
      },
    },
    { additionalProperties: s.json() },
  );
