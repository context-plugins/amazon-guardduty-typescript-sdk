import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectionRuleRuntimePlatformsSchema,
  type DetectionRuleRuntimePlatforms,
} from "./detection-rule-runtime-platforms.js";

export type DetectionRuleRuntimeMonitoringDetails = {
  platforms?: DetectionRuleRuntimePlatforms;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleRuntimeMonitoringDetailsSchema: Schema<DetectionRuleRuntimeMonitoringDetails> =
  s.object<DetectionRuleRuntimeMonitoringDetails>(
    {
      platforms: s.optional(s.lazy(() => detectionRuleRuntimePlatformsSchema)),
      _keysMap: {
        platforms: "Platforms",
      },
    },
    { additionalProperties: s.json() },
  );
