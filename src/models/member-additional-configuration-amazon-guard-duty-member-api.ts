import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameMemberAdditionalConfigurationSchema,
  type NameMemberAdditionalConfiguration,
} from "./name-member-additional-configuration.js";
import {
  statusMemberAdditionalConfigurationSchema,
  type StatusMemberAdditionalConfiguration,
} from "./status-member-additional-configuration.js";

export type MemberAdditionalConfigurationAmazonGuardDutyMemberApi = {
  /** Name of the additional configuration. */
  name?: NameMemberAdditionalConfiguration;
  /** Status of the additional configuration. */
  status?: StatusMemberAdditionalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAdditionalConfigurationAmazonGuardDutyMemberApiSchema: Schema<MemberAdditionalConfigurationAmazonGuardDutyMemberApi> =
  s.object<MemberAdditionalConfigurationAmazonGuardDutyMemberApi>(
    {
      name: s.optional(s.lazy(() => nameMemberAdditionalConfigurationSchema)),
      status: s.optional(s.lazy(() => statusMemberAdditionalConfigurationSchema)),
      _keysMap: {
        name: "Name",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
