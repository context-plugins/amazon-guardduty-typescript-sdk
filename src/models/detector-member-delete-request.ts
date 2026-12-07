import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorMemberDeleteRequest = {
  /** A list of account IDs of the GuardDuty member accounts that you want to delete. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorMemberDeleteRequestSchema: Schema<DetectorMemberDeleteRequest> =
  s.object<DetectorMemberDeleteRequest>(
    {
      accountIds: s.array(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
