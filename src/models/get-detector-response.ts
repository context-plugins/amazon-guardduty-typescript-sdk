import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationsResultSchema,
  type DataSourceConfigurationsResult,
} from "./data-source-configurations-result.js";
import {
  detectorFeatureConfigurationResultSchema,
  type DetectorFeatureConfigurationResult,
} from "./detector-feature-configuration-result.js";
import {
  findingPublishingFrequencySchema,
  type FindingPublishingFrequency,
} from "./finding-publishing-frequency.js";
import {
  statusGetDetectorResponseSchema,
  type StatusGetDetectorResponse,
} from "./status-get-detector-response.js";

export type GetDetectorResponse = {
  /** The timestamp of when the detector was created. */
  createdAt?: string;
  /** The publishing frequency of the finding. */
  findingPublishingFrequency?: FindingPublishingFrequency;
  /** The GuardDuty service role. */
  serviceRole: string;
  /** The detector status. */
  status: StatusGetDetectorResponse;
  /** The last-updated timestamp for the detector. */
  updatedAt?: string;
  dataSources?: DataSourceConfigurationsResult;
  /** The tags of the detector resource. */
  tags?: Record<string, string>;
  /** Describes the features that have been enabled for the detector. */
  features?: DetectorFeatureConfigurationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDetectorResponseSchema: Schema<GetDetectorResponse> = s.object<GetDetectorResponse>(
  {
    createdAt: s.optional(s.string()),
    findingPublishingFrequency: s.optional(s.lazy(() => findingPublishingFrequencySchema)),
    serviceRole: s.string(),
    status: statusGetDetectorResponseSchema,
    updatedAt: s.optional(s.string()),
    dataSources: s.optional(s.lazy(() => dataSourceConfigurationsResultSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    features: s.optional(s.array(s.lazy(() => detectorFeatureConfigurationResultSchema))),
    _keysMap: {
      createdAt: "CreatedAt",
      findingPublishingFrequency: "FindingPublishingFrequency",
      serviceRole: "ServiceRole",
      status: "Status",
      updatedAt: "UpdatedAt",
      dataSources: "DataSources",
      tags: "Tags",
      features: "Features",
    },
  },
  { additionalProperties: s.json() },
);
