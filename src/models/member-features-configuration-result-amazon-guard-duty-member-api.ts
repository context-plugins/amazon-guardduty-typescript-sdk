import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedByMemberFeaturesConfigurationResultSchema,
  type ManagedByMemberFeaturesConfigurationResult,
} from "./managed-by-member-features-configuration-result.js";
import {
  memberAdditionalConfigurationResultSchema,
  type MemberAdditionalConfigurationResult,
} from "./member-additional-configuration-result.js";
import {
  nameMemberFeaturesConfigurationResultSchema,
  type NameMemberFeaturesConfigurationResult,
} from "./name-member-features-configuration-result.js";
import {
  statusMemberFeaturesConfigurationResultSchema,
  type StatusMemberFeaturesConfigurationResult,
} from "./status-member-features-configuration-result.js";

export type MemberFeaturesConfigurationResultAmazonGuardDutyMemberApi = {
  /** Indicates the name of the feature that is enabled for the detector. */
  name?: NameMemberFeaturesConfigurationResult;
  /** Indicates the status of the feature that is enabled for the detector. */
  status?: StatusMemberFeaturesConfigurationResult;
  /** The timestamp at which the feature object was updated. */
  updatedAt?: Date;
  /**
   * Indicates the additional configuration of the feature that is configured for the member
   * account.
   */
  additionalConfiguration?: MemberAdditionalConfigurationResult[];
  /**
   * Indicates what manages the feature. A value of GUARDDUTY_POLICY means a GuardDuty policy
   * manages the feature.
   */
  managedBy?: ManagedByMemberFeaturesConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberFeaturesConfigurationResultAmazonGuardDutyMemberApiSchema: Schema<MemberFeaturesConfigurationResultAmazonGuardDutyMemberApi> =
  s.object<MemberFeaturesConfigurationResultAmazonGuardDutyMemberApi>(
    {
      name: s.optional(s.lazy(() => nameMemberFeaturesConfigurationResultSchema)),
      status: s.optional(s.lazy(() => statusMemberFeaturesConfigurationResultSchema)),
      updatedAt: s.optional(s.dateTime()),
      additionalConfiguration: s.optional(s.array(s.lazy(() => memberAdditionalConfigurationResultSchema))),
      managedBy: s.optional(s.lazy(() => managedByMemberFeaturesConfigurationResultSchema)),
      _keysMap: {
        name: "Name",
        status: "Status",
        updatedAt: "UpdatedAt",
        additionalConfiguration: "AdditionalConfiguration",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
