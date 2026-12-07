import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedBySchema, type ManagedBy } from "./managed-by.js";
import {
  nameMemberAdditionalConfigurationResultSchema,
  type NameMemberAdditionalConfigurationResult,
} from "./name-member-additional-configuration-result.js";
import {
  statusMemberAdditionalConfigurationResultSchema,
  type StatusMemberAdditionalConfigurationResult,
} from "./status-member-additional-configuration-result.js";

export type MemberAdditionalConfigurationResult = {
  /** Indicates the name of the additional configuration that is set for the member account. */
  name?: NameMemberAdditionalConfigurationResult;
  /** Indicates the status of the additional configuration that is set for the member account. */
  status?: StatusMemberAdditionalConfigurationResult;
  /**
   * The timestamp at which the additional configuration was set for the member account. This is in
   * UTC format.
   */
  updatedAt?: Date;
  /**
   * Indicates what manages the additional configuration. A value of GUARDDUTY_POLICY means a
   * GuardDuty policy manages the additional configuration.
   */
  managedBy?: ManagedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAdditionalConfigurationResultSchema: Schema<MemberAdditionalConfigurationResult> =
  s.object<MemberAdditionalConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameMemberAdditionalConfigurationResultSchema)),
      status: s.optional(s.lazy(() => statusMemberAdditionalConfigurationResultSchema)),
      updatedAt: s.optional(s.dateTime()),
      managedBy: s.optional(s.lazy(() => managedBySchema)),
      _keysMap: {
        name: "Name",
        status: "Status",
        updatedAt: "UpdatedAt",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
