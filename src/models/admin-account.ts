import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminStatusSchema, type AdminStatus } from "./admin-status.js";

export type AdminAccount = {
  /** The Amazon Web Services account ID for the account. */
  adminAccountId?: string;
  /** Indicates whether the account is enabled as the delegated administrator. */
  adminStatus?: AdminStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminAccountSchema: Schema<AdminAccount> = s.object<AdminAccount>(
  {
    adminAccountId: s.optional(s.string()),
    adminStatus: s.optional(s.lazy(() => adminStatusSchema)),
    _keysMap: {
      adminAccountId: "AdminAccountId",
      adminStatus: "AdminStatus",
    },
  },
  { additionalProperties: s.json() },
);
