import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A value that specifies how frequently updated findings are exported. */
export const FindingPublishingFrequencyDetectorRequest = {
  FifteenMinutes: "FIFTEEN_MINUTES",
  OneHour: "ONE_HOUR",
  SixHours: "SIX_HOURS",
} as const;
export type FindingPublishingFrequencyDetectorRequest =
  | (typeof FindingPublishingFrequencyDetectorRequest)[keyof typeof FindingPublishingFrequencyDetectorRequest]
  | (string & {});

export const findingPublishingFrequencyDetectorRequestSchema: EnumSchema<FindingPublishingFrequencyDetectorRequest> =
  s.enumOf<FindingPublishingFrequencyDetectorRequest>(FindingPublishingFrequencyDetectorRequest);
