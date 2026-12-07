import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectorAdditionalConfigurationSchema,
  type DetectorAdditionalConfiguration,
} from "./detector-additional-configuration.js";
import {
  nameDetectorFeatureConfigurationSchema,
  type NameDetectorFeatureConfiguration,
} from "./name-detector-feature-configuration.js";
import { statusVariantOvrfnhSchema, type StatusVariantOvrfnh } from "./status-variant-ovrfnh.js";

export type DetectorFeatureConfiguration = {
  /** The name of the feature. */
  name?: NameDetectorFeatureConfiguration;
  /** The status of the feature. */
  status?: StatusVariantOvrfnh;
  /** Additional configuration for a resource. */
  additionalConfiguration?: DetectorAdditionalConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFeatureConfigurationSchema: Schema<DetectorFeatureConfiguration> =
  s.object<DetectorFeatureConfiguration>(
    {
      name: s.optional(s.lazy(() => nameDetectorFeatureConfigurationSchema)),
      status: s.optional(s.lazy(() => statusVariantOvrfnhSchema)),
      additionalConfiguration: s.optional(s.array(s.lazy(() => detectorAdditionalConfigurationSchema))),
      _keysMap: {
        name: "Name",
        status: "Status",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
