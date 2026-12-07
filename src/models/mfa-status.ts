import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether or not multi-factor authencation (MFA) was used during authentication. In
 * Amazon Web Services CloudTrail, you can find this value as
 * userIdentity.sessionContext.attributes.mfaAuthenticated.
 */
export const MfaStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type MfaStatus = (typeof MfaStatus)[keyof typeof MfaStatus] | (string & {});

export const mfaStatusSchema: EnumSchema<MfaStatus> = s.enumOf<MfaStatus>(MfaStatus);
