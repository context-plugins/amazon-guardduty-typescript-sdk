import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorFreeTrialDaysRemainingRequest = {
  /** A list of account identifiers of the GuardDuty member account. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFreeTrialDaysRemainingRequestSchema: Schema<DetectorFreeTrialDaysRemainingRequest> =
  s.object<DetectorFreeTrialDaysRemainingRequest>(
    {
      accountIds: s.array(s.string()),
      _keysMap: {
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
