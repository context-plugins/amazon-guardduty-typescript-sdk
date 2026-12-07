import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorAdministratorRequest = {
  /** The account ID of the GuardDuty administrator account whose invitation you're accepting. */
  administratorId: string;
  /** The value that is used to validate the administrator account to the member account. */
  invitationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorAdministratorRequestSchema: Schema<DetectorAdministratorRequest> =
  s.object<DetectorAdministratorRequest>(
    {
      administratorId: s.string(),
      invitationId: s.string(),
      _keysMap: {
        administratorId: "AdministratorId",
        invitationId: "InvitationId",
      },
    },
    { additionalProperties: s.json() },
  );
