import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adminAccountSchema, type AdminAccount } from "./admin-account.js";

export type ListOrganizationAdminAccountsResponse = {
  /** A list of accounts configured as GuardDuty delegated administrators. */
  adminAccounts?: AdminAccount[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrganizationAdminAccountsResponseSchema: Schema<ListOrganizationAdminAccountsResponse> =
  s.object<ListOrganizationAdminAccountsResponse>(
    {
      adminAccounts: s.optional(s.array(s.lazy(() => adminAccountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        adminAccounts: "AdminAccounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
