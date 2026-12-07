import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberDataSourceConfigurationSchema,
  type MemberDataSourceConfiguration,
} from "./member-data-source-configuration.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type GetMemberDetectorsResponse = {
  /** An object that describes which data sources are enabled for a member account. */
  memberDataSourceConfigurations: MemberDataSourceConfiguration[];
  /**
   * A list of member account IDs that were unable to be processed along with an explanation for why
   * they were not processed.
   */
  unprocessedAccounts: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMemberDetectorsResponseSchema: Schema<GetMemberDetectorsResponse> =
  s.object<GetMemberDetectorsResponse>(
    {
      memberDataSourceConfigurations: s.array(s.lazy(() => memberDataSourceConfigurationSchema)),
      unprocessedAccounts: s.array(s.lazy(() => unprocessedAccountSchema)),
      _keysMap: {
        memberDataSourceConfigurations: "MemberDataSourceConfigurations",
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
