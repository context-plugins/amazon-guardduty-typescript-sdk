import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.
 */
export const FindingPublishingFrequencyDetectorRequestUpdateDetector = {
  FifteenMinutes: "FIFTEEN_MINUTES",
  OneHour: "ONE_HOUR",
  SixHours: "SIX_HOURS",
} as const;
export type FindingPublishingFrequencyDetectorRequestUpdateDetector =
  | (typeof FindingPublishingFrequencyDetectorRequestUpdateDetector)[keyof typeof FindingPublishingFrequencyDetectorRequestUpdateDetector]
  | (string & {});

export const findingPublishingFrequencyDetectorRequestUpdateDetectorSchema: EnumSchema<FindingPublishingFrequencyDetectorRequestUpdateDetector> =
  s.enumOf<FindingPublishingFrequencyDetectorRequestUpdateDetector>(
    FindingPublishingFrequencyDetectorRequestUpdateDetector,
  );
