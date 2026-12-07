import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the auto-enablement configuration of GuardDuty or any of the corresponding protection
 * plans for the member accounts in the organization. NEW: Indicates that when a new account joins
 * the organization, they will have GuardDuty or any of the corresponding protection plans enabled
 * automatically. ALL: Indicates that all accounts in the organization have GuardDuty and any of the
 * corresponding protection plans enabled automatically. This includes NEW accounts that join the
 * organization and accounts that may have been suspended or removed from the organization in
 * GuardDuty. NONE: Indicates t
 */
export const AutoEnableOrganizationMembers = {
  New: "NEW",
  All: "ALL",
  None: "NONE",
} as const;
export type AutoEnableOrganizationMembers =
  | (typeof AutoEnableOrganizationMembers)[keyof typeof AutoEnableOrganizationMembers]
  | (string & {});

export const autoEnableOrganizationMembersSchema: EnumSchema<AutoEnableOrganizationMembers> =
  s.enumOf<AutoEnableOrganizationMembers>(AutoEnableOrganizationMembers);
