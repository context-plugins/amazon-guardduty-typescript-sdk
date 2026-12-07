import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminEnableRequest = {
  /**
   * The Amazon Web Services account ID for the organization account to be enabled as a GuardDuty
   * delegated administrator.
   */
  adminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminEnableRequestSchema: Schema<AdminEnableRequest> = s.object<AdminEnableRequest>(
  {
    adminAccountId: s.string(),
    _keysMap: {
      adminAccountId: "AdminAccountId",
    },
  },
  { additionalProperties: s.json() },
);
