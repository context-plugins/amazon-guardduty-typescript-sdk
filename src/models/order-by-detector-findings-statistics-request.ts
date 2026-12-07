import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Displays the sorted findings in the requested order. The default value of orderBy is DESC. You
 * can use this parameter only with the groupBy parameter.
 */
export const OrderByDetectorFindingsStatisticsRequest = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderByDetectorFindingsStatisticsRequest =
  | (typeof OrderByDetectorFindingsStatisticsRequest)[keyof typeof OrderByDetectorFindingsStatisticsRequest]
  | (string & {});

export const orderByDetectorFindingsStatisticsRequestSchema: EnumSchema<OrderByDetectorFindingsStatisticsRequest> =
  s.enumOf<OrderByDetectorFindingsStatisticsRequest>(OrderByDetectorFindingsStatisticsRequest);
