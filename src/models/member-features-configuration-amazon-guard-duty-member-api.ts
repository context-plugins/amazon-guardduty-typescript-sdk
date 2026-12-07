import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAdditionalConfigurationAmazonGuardDutyMemberApiSchema,
  type MemberAdditionalConfigurationAmazonGuardDutyMemberApi,
} from "./member-additional-configuration-amazon-guard-duty-member-api.js";
import {
  nameMemberFeaturesConfigurationSchema,
  type NameMemberFeaturesConfiguration,
} from "./name-member-features-configuration.js";
import {
  statusMemberFeaturesConfigurationSchema,
  type StatusMemberFeaturesConfiguration,
} from "./status-member-features-configuration.js";

export type MemberFeaturesConfigurationAmazonGuardDutyMemberApi = {
  /** The name of the feature. */
  name?: NameMemberFeaturesConfiguration;
  /** The status of the feature. */
  status?: StatusMemberFeaturesConfiguration;
  /** Additional configuration of the feature for the member account. */
  additionalConfiguration?: MemberAdditionalConfigurationAmazonGuardDutyMemberApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberFeaturesConfigurationAmazonGuardDutyMemberApiSchema: Schema<MemberFeaturesConfigurationAmazonGuardDutyMemberApi> =
  s.object<MemberFeaturesConfigurationAmazonGuardDutyMemberApi>(
    {
      name: s.optional(s.lazy(() => nameMemberFeaturesConfigurationSchema)),
      status: s.optional(s.lazy(() => statusMemberFeaturesConfigurationSchema)),
      additionalConfiguration: s.optional(
        s.array(s.lazy(() => memberAdditionalConfigurationAmazonGuardDutyMemberApiSchema)),
      ),
      _keysMap: {
        name: "Name",
        status: "Status",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
