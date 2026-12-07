import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of threatIntelSet file uploaded. */
export const StatusGetThreatIntelSetResponse = {
  Inactive: "INACTIVE",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deactivating: "DEACTIVATING",
  Error: "ERROR",
  DeletePending: "DELETE_PENDING",
  Deleted: "DELETED",
} as const;
export type StatusGetThreatIntelSetResponse =
  | (typeof StatusGetThreatIntelSetResponse)[keyof typeof StatusGetThreatIntelSetResponse]
  | (string & {});

export const statusGetThreatIntelSetResponseSchema: EnumSchema<StatusGetThreatIntelSetResponse> =
  s.enumOf<StatusGetThreatIntelSetResponse>(StatusGetThreatIntelSetResponse);
