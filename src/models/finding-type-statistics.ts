import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingTypeStatistics = {
  /** Name of the finding type. */
  findingType?: string;
  /** The timestamp at which this finding type was last generated in your environment. */
  lastGeneratedAt?: Date;
  /** The total number of findings associated with generated for each distinct finding type. */
  totalFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingTypeStatisticsSchema: Schema<FindingTypeStatistics> = s.object<FindingTypeStatistics>(
  {
    findingType: s.optional(s.string()),
    lastGeneratedAt: s.optional(s.dateTime()),
    totalFindings: s.optional(s.int()),
    _keysMap: {
      findingType: "FindingType",
      lastGeneratedAt: "LastGeneratedAt",
      totalFindings: "TotalFindings",
    },
  },
  { additionalProperties: s.json() },
);
