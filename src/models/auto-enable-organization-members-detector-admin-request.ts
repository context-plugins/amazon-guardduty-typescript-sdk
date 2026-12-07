import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the auto-enablement configuration of GuardDuty for the member accounts in the
 * organization. You must provide a value for either autoEnableOrganizationMembers or autoEnable.
 * Use one of the following configuration values for autoEnableOrganizationMembers: NEW: Indicates
 * that when a new account joins the organization, they will have GuardDuty enabled automatically.
 * ALL: Indicates that all accounts in the organization have GuardDuty enabled automatically. This
 * includes NEW accounts that join the organization and accounts that may have been suspended or
 * removed from the organization in Gu
 */
export const AutoEnableOrganizationMembersDetectorAdminRequest = {
  New: "NEW",
  All: "ALL",
  None: "NONE",
} as const;
export type AutoEnableOrganizationMembersDetectorAdminRequest =
  | (typeof AutoEnableOrganizationMembersDetectorAdminRequest)[keyof typeof AutoEnableOrganizationMembersDetectorAdminRequest]
  | (string & {});

export const autoEnableOrganizationMembersDetectorAdminRequestSchema: EnumSchema<AutoEnableOrganizationMembersDetectorAdminRequest> =
  s.enumOf<AutoEnableOrganizationMembersDetectorAdminRequest>(
    AutoEnableOrganizationMembersDetectorAdminRequest,
  );
