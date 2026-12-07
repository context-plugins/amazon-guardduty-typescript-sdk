import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the account is enabled as the delegated administrator. */
export const AdminStatus = {
  Enabled: "ENABLED",
  DisableInProgress: "DISABLE_IN_PROGRESS",
} as const;
export type AdminStatus = (typeof AdminStatus)[keyof typeof AdminStatus] | (string & {});

export const adminStatusSchema: EnumSchema<AdminStatus> = s.enumOf<AdminStatus>(AdminStatus);
