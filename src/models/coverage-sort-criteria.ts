import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeNameSchema, type AttributeName } from "./attribute-name.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type CoverageSortCriteria = {
  /**
   * Represents the field name used to sort the coverage details. Replace the enum value
   * CLUSTER_NAME with EKS_CLUSTER_NAME. CLUSTER_NAME has been deprecated.
   */
  attributeName?: AttributeName;
  /** The order in which the sorted findings are to be displayed. */
  orderBy?: OrderBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageSortCriteriaSchema: Schema<CoverageSortCriteria> = s.object<CoverageSortCriteria>(
  {
    attributeName: s.optional(s.lazy(() => attributeNameSchema)),
    orderBy: s.optional(s.lazy(() => orderBySchema)),
    _keysMap: {
      attributeName: "AttributeName",
      orderBy: "OrderBy",
    },
  },
  { additionalProperties: s.json() },
);
