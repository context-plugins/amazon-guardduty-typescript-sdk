import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorMasterRequest = {
  /** The account ID of the GuardDuty administrator account whose invitation you're accepting. */
  masterId: string;
  /** The value that is used to validate the administrator account to the member account. */
  invitationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMasterRequestSchema: Schema<DetectorMasterRequest> = s.object<DetectorMasterRequest>(
  {
    masterId: s.string(),
    invitationId: s.string(),
    _keysMap: {
      masterId: "MasterId",
      invitationId: "InvitationId",
    },
  },
  { additionalProperties: s.json() },
);
