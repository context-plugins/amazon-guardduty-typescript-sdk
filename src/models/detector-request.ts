import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationsSchema,
  type DataSourceConfigurations,
} from "./data-source-configurations.js";
import {
  detectorFeatureConfigurationSchema,
  type DetectorFeatureConfiguration,
} from "./detector-feature-configuration.js";
import {
  findingPublishingFrequencyDetectorRequestSchema,
  type FindingPublishingFrequencyDetectorRequest,
} from "./finding-publishing-frequency-detector-request.js";

export type DetectorRequest = {
  /** A Boolean value that specifies whether the detector is to be enabled. */
  enable: boolean;
  /** The idempotency token for the create request. */
  clientToken?: string;
  /** A value that specifies how frequently updated findings are exported. */
  findingPublishingFrequency?: FindingPublishingFrequencyDetectorRequest;
  dataSources?: DataSourceConfigurations;
  /** The tags to be added to a new detector resource. */
  tags?: Record<string, string>;
  /** A list of features that will be configured for the detector. */
  features?: DetectorFeatureConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorRequestSchema: Schema<DetectorRequest> = s.object<DetectorRequest>(
  {
    enable: s.boolean(),
    clientToken: s.optional(s.string()),
    findingPublishingFrequency: s.optional(s.lazy(() => findingPublishingFrequencyDetectorRequestSchema)),
    dataSources: s.optional(s.lazy(() => dataSourceConfigurationsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    features: s.optional(s.array(s.lazy(() => detectorFeatureConfigurationSchema))),
    _keysMap: {
      enable: "Enable",
      clientToken: "ClientToken",
      findingPublishingFrequency: "FindingPublishingFrequency",
      dataSources: "DataSources",
      tags: "Tags",
      features: "Features",
    },
  },
  { additionalProperties: s.json() },
);
