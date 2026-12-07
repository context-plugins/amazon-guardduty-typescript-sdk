import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminDisableRequest = {
  /**
   * The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty
   * delegated administrator.
   */
  adminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminDisableRequestSchema: Schema<AdminDisableRequest> = s.object<AdminDisableRequest>(
  {
    adminAccountId: s.string(),
    _keysMap: {
      adminAccountId: "AdminAccountId",
    },
  },
  { additionalProperties: s.json() },
);
