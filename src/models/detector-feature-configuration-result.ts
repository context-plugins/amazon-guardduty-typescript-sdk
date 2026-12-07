import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectorAdditionalConfigurationResultSchema,
  type DetectorAdditionalConfigurationResult,
} from "./detector-additional-configuration-result.js";
import { managedByVariantWescraSchema, type ManagedByVariantWescra } from "./managed-by-variant-wescra.js";
import {
  nameDetectorFeatureConfigurationResultSchema,
  type NameDetectorFeatureConfigurationResult,
} from "./name-detector-feature-configuration-result.js";
import { statusVariantTlulrdSchema, type StatusVariantTlulrd } from "./status-variant-tlulrd.js";

export type DetectorFeatureConfigurationResult = {
  /** Indicates the name of the feature that can be enabled for the detector. */
  name?: NameDetectorFeatureConfigurationResult;
  /** Indicates the status of the feature that is enabled for the detector. */
  status?: StatusVariantTlulrd;
  /** The timestamp at which the feature object was updated. */
  updatedAt?: Date;
  /** Additional configuration for a resource. */
  additionalConfiguration?: DetectorAdditionalConfigurationResult[];
  /**
   * Indicates what manages the feature. A value of GUARDDUTY_POLICY means a GuardDuty policy
   * manages the feature.
   */
  managedBy?: ManagedByVariantWescra;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFeatureConfigurationResultSchema: Schema<DetectorFeatureConfigurationResult> =
  s.object<DetectorFeatureConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameDetectorFeatureConfigurationResultSchema)),
      status: s.optional(s.lazy(() => statusVariantTlulrdSchema)),
      updatedAt: s.optional(s.dateTime()),
      additionalConfiguration: s.optional(s.array(s.lazy(() => detectorAdditionalConfigurationResultSchema))),
      managedBy: s.optional(s.lazy(() => managedByVariantWescraSchema)),
      _keysMap: {
        name: "Name",
        status: "Status",
        updatedAt: "UpdatedAt",
        additionalConfiguration: "AdditionalConfiguration",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
