import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingStatisticType = {
  CountBySeverity: "COUNT_BY_SEVERITY",
} as const;
export type FindingStatisticType =
  | (typeof FindingStatisticType)[keyof typeof FindingStatisticType]
  | (string & {});

export const findingStatisticTypeSchema: EnumSchema<FindingStatisticType> =
  s.enumOf<FindingStatisticType>(FindingStatisticType);
