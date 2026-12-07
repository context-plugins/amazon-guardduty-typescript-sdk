import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mfaStatusSchema, type MfaStatus } from "./mfa-status.js";

export type Session = {
  /** The unique identifier of the session. */
  uid?: string;
  /**
   * Indicates whether or not multi-factor authencation (MFA) was used during authentication. In
   * Amazon Web Services CloudTrail, you can find this value as
   * userIdentity.sessionContext.attributes.mfaAuthenticated.
   */
  mfaStatus?: MfaStatus;
  /**
   * The timestamp for when the session was created. In Amazon Web Services CloudTrail, you can find
   * this value as userIdentity.sessionContext.attributes.creationDate.
   */
  createdTime?: Date;
  /**
   * Identifier of the session issuer. In Amazon Web Services CloudTrail, you can find this value as
   * userIdentity.sessionContext.sessionIssuer.arn.
   */
  issuer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    uid: s.optional(s.string()),
    mfaStatus: s.optional(s.lazy(() => mfaStatusSchema)),
    createdTime: s.optional(s.dateTime()),
    issuer: s.optional(s.string()),
    _keysMap: {
      uid: "Uid",
      mfaStatus: "MfaStatus",
      createdTime: "CreatedTime",
      issuer: "Issuer",
    },
  },
  { additionalProperties: s.json() },
);
