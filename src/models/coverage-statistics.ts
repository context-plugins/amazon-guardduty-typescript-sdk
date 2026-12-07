import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageStatistics = {
  /** Represents coverage statistics for EKS clusters aggregated by resource type. */
  countByResourceType?: Record<string, number>;
  /** Represents coverage statistics for EKS clusters aggregated by coverage status. */
  countByCoverageStatus?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageStatisticsSchema: Schema<CoverageStatistics> = s.object<CoverageStatistics>(
  {
    countByResourceType: s.optional(s.record(s.string(), s.int())),
    countByCoverageStatus: s.optional(s.record(s.string(), s.int())),
    _keysMap: {
      countByResourceType: "CountByResourceType",
      countByCoverageStatus: "CountByCoverageStatus",
    },
  },
  { additionalProperties: s.json() },
);
