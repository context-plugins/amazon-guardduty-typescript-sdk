import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order by which the sorted findings are to be displayed. */
export const OrderBySortCriteria = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderBySortCriteria =
  | (typeof OrderBySortCriteria)[keyof typeof OrderBySortCriteria]
  | (string & {});

export const orderBySortCriteriaSchema: EnumSchema<OrderBySortCriteria> =
  s.enumOf<OrderBySortCriteria>(OrderBySortCriteria);
