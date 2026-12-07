import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the associated threat entity set. */
export const StatusAmazonGuardDutyThreatentitysetApi = {
  Inactive: "INACTIVE",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deactivating: "DEACTIVATING",
  Error: "ERROR",
  DeletePending: "DELETE_PENDING",
  Deleted: "DELETED",
} as const;
export type StatusAmazonGuardDutyThreatentitysetApi =
  | (typeof StatusAmazonGuardDutyThreatentitysetApi)[keyof typeof StatusAmazonGuardDutyThreatentitysetApi]
  | (string & {});

export const statusAmazonGuardDutyThreatentitysetApiSchema: EnumSchema<StatusAmazonGuardDutyThreatentitysetApi> =
  s.enumOf<StatusAmazonGuardDutyThreatentitysetApi>(StatusAmazonGuardDutyThreatentitysetApi);
