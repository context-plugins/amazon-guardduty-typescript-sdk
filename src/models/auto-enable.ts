import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the status of the feature that is configured for the member accounts within the
 * organization. NEW: Indicates that when a new account joins the organization, they will have the
 * feature enabled automatically. ALL: Indicates that all accounts in the organization have the
 * feature enabled automatically. This includes NEW accounts that join the organization and accounts
 * that may have been suspended or removed from the organization in GuardDuty. NONE: Indicates that
 * the feature will not be automatically enabled for any account in the organization. In this case,
 * each account will be managed
 */
export const AutoEnable = {
  New: "NEW",
  None: "NONE",
  All: "ALL",
} as const;
export type AutoEnable = (typeof AutoEnable)[keyof typeof AutoEnable] | (string & {});

export const autoEnableSchema: EnumSchema<AutoEnable> = s.enumOf<AutoEnable>(AutoEnable);
