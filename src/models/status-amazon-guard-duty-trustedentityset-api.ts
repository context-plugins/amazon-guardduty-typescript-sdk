import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the associated trusted entity set. */
export const StatusAmazonGuardDutyTrustedentitysetApi = {
  Inactive: "INACTIVE",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deactivating: "DEACTIVATING",
  Error: "ERROR",
  DeletePending: "DELETE_PENDING",
  Deleted: "DELETED",
} as const;
export type StatusAmazonGuardDutyTrustedentitysetApi =
  | (typeof StatusAmazonGuardDutyTrustedentitysetApi)[keyof typeof StatusAmazonGuardDutyTrustedentitysetApi]
  | (string & {});

export const statusAmazonGuardDutyTrustedentitysetApiSchema: EnumSchema<StatusAmazonGuardDutyTrustedentitysetApi> =
  s.enumOf<StatusAmazonGuardDutyTrustedentitysetApi>(StatusAmazonGuardDutyTrustedentitysetApi);
