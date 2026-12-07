import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountStatistics = {
  /** The ID of the Amazon Web Services account. */
  accountId?: string;
  /** The timestamp at which the finding for this account was last generated. */
  lastGeneratedAt?: Date;
  /** The total number of findings associated with an account. */
  totalFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountStatisticsSchema: Schema<AccountStatistics> = s.object<AccountStatistics>(
  {
    accountId: s.optional(s.string()),
    lastGeneratedAt: s.optional(s.dateTime()),
    totalFindings: s.optional(s.int()),
    _keysMap: {
      accountId: "AccountId",
      lastGeneratedAt: "LastGeneratedAt",
      totalFindings: "TotalFindings",
    },
  },
  { additionalProperties: s.json() },
);
