import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeNameAmazonGuardDutyInvestigationApiSchema,
  type AttributeNameAmazonGuardDutyInvestigationApi,
} from "./attribute-name-amazon-guard-duty-investigation-api.js";
import {
  orderByAmazonGuardDutyInvestigationApiSchema,
  type OrderByAmazonGuardDutyInvestigationApi,
} from "./order-by-amazon-guard-duty-investigation-api.js";

export type InvestigationSortCriteria = {
  /** The attribute by which to sort investigations. */
  attributeName?: AttributeNameAmazonGuardDutyInvestigationApi;
  /** The order in which the sorted results are to be displayed. */
  orderBy?: OrderByAmazonGuardDutyInvestigationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationSortCriteriaSchema: Schema<InvestigationSortCriteria> =
  s.object<InvestigationSortCriteria>(
    {
      attributeName: s.optional(s.lazy(() => attributeNameAmazonGuardDutyInvestigationApiSchema)),
      orderBy: s.optional(s.lazy(() => orderByAmazonGuardDutyInvestigationApiSchema)),
      _keysMap: {
        attributeName: "AttributeName",
        orderBy: "OrderBy",
      },
    },
    { additionalProperties: s.json() },
  );
