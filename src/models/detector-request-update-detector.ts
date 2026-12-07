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
  findingPublishingFrequencyDetectorRequestUpdateDetectorSchema,
  type FindingPublishingFrequencyDetectorRequestUpdateDetector,
} from "./finding-publishing-frequency-detector-request-update-detector.js";

export type DetectorRequestUpdateDetector = {
  /** Specifies whether the detector is enabled or not enabled. */
  enable?: boolean;
  /**
   * An enum value that specifies how frequently findings are exported, such as to CloudWatch
   * Events.
   */
  findingPublishingFrequency?: FindingPublishingFrequencyDetectorRequestUpdateDetector;
  dataSources?: DataSourceConfigurations;
  /** Provides the features that will be updated for the detector. */
  features?: DetectorFeatureConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorRequestUpdateDetectorSchema: Schema<DetectorRequestUpdateDetector> =
  s.object<DetectorRequestUpdateDetector>(
    {
      enable: s.optional(s.boolean()),
      findingPublishingFrequency: s.optional(
        s.lazy(() => findingPublishingFrequencyDetectorRequestUpdateDetectorSchema),
      ),
      dataSources: s.optional(s.lazy(() => dataSourceConfigurationsSchema)),
      features: s.optional(s.array(s.lazy(() => detectorFeatureConfigurationSchema))),
      _keysMap: {
        enable: "Enable",
        findingPublishingFrequency: "FindingPublishingFrequency",
        dataSources: "DataSources",
        features: "Features",
      },
    },
    { additionalProperties: s.json() },
  );
