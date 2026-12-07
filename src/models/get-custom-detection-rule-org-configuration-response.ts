import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectionRuleOrgConfigurationSchema,
  type DetectionRuleOrgConfiguration,
} from "./detection-rule-org-configuration.js";

export type GetCustomDetectionRuleOrgConfigurationResponse = {
  configuration: DetectionRuleOrgConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomDetectionRuleOrgConfigurationResponseSchema: Schema<GetCustomDetectionRuleOrgConfigurationResponse> =
  s.object<GetCustomDetectionRuleOrgConfigurationResponse>(
    {
      configuration: detectionRuleOrgConfigurationSchema,
      _keysMap: {
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
