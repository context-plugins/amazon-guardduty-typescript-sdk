import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publishing frequency of the finding. */
export const FindingPublishingFrequency = {
  FifteenMinutes: "FIFTEEN_MINUTES",
  OneHour: "ONE_HOUR",
  SixHours: "SIX_HOURS",
} as const;
export type FindingPublishingFrequency =
  | (typeof FindingPublishingFrequency)[keyof typeof FindingPublishingFrequency]
  | (string & {});

export const findingPublishingFrequencySchema: EnumSchema<FindingPublishingFrequency> =
  s.enumOf<FindingPublishingFrequency>(FindingPublishingFrequency);
