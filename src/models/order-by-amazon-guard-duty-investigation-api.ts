import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The order in which the sorted results are to be displayed. */
export const OrderByAmazonGuardDutyInvestigationApi = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrderByAmazonGuardDutyInvestigationApi =
  | (typeof OrderByAmazonGuardDutyInvestigationApi)[keyof typeof OrderByAmazonGuardDutyInvestigationApi]
  | (string & {});

export const orderByAmazonGuardDutyInvestigationApiSchema: EnumSchema<OrderByAmazonGuardDutyInvestigationApi> =
  s.enumOf<OrderByAmazonGuardDutyInvestigationApi>(OrderByAmazonGuardDutyInvestigationApi);
