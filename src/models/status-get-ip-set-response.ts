import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of IPSet file that was uploaded. */
export const StatusGetIpSetResponse = {
  Inactive: "INACTIVE",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deactivating: "DEACTIVATING",
  Error: "ERROR",
  DeletePending: "DELETE_PENDING",
  Deleted: "DELETED",
} as const;
export type StatusGetIpSetResponse =
  | (typeof StatusGetIpSetResponse)[keyof typeof StatusGetIpSetResponse]
  | (string & {});

export const statusGetIpSetResponseSchema: EnumSchema<StatusGetIpSetResponse> =
  s.enumOf<StatusGetIpSetResponse>(StatusGetIpSetResponse);
