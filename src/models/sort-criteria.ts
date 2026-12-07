import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderBySortCriteriaSchema, type OrderBySortCriteria } from "./order-by-sort-criteria.js";

export type SortCriteria = {
  /** Represents the finding attribute, such as accountId, that sorts the findings. */
  attributeName?: string;
  /** The order by which the sorted findings are to be displayed. */
  orderBy?: OrderBySortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortCriteriaSchema: Schema<SortCriteria> = s.object<SortCriteria>(
  {
    attributeName: s.optional(s.string()),
    orderBy: s.optional(s.lazy(() => orderBySortCriteriaSchema)),
    _keysMap: {
      attributeName: "AttributeName",
      orderBy: "OrderBy",
    },
  },
  { additionalProperties: s.json() },
);
