import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedByVariantWescraSchema, type ManagedByVariantWescra } from "./managed-by-variant-wescra.js";
import {
  memberAdditionalConfigurationResultSchema,
  type MemberAdditionalConfigurationResult,
} from "./member-additional-configuration-result.js";
import {
  nameMemberFeaturesConfigurationResultSchema,
  type NameMemberFeaturesConfigurationResult,
} from "./name-member-features-configuration-result.js";
import { statusVariantTlulrdSchema, type StatusVariantTlulrd } from "./status-variant-tlulrd.js";

export type MemberFeaturesConfigurationResult = {
  /** Indicates the name of the feature that is enabled for the detector. */
  name?: NameMemberFeaturesConfigurationResult;
  /** Indicates the status of the feature that is enabled for the detector. */
  status?: StatusVariantTlulrd;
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
  managedBy?: ManagedByVariantWescra;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberFeaturesConfigurationResultSchema: Schema<MemberFeaturesConfigurationResult> =
  s.object<MemberFeaturesConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameMemberFeaturesConfigurationResultSchema)),
      status: s.optional(s.lazy(() => statusVariantTlulrdSchema)),
      updatedAt: s.optional(s.dateTime()),
      additionalConfiguration: s.optional(s.array(s.lazy(() => memberAdditionalConfigurationResultSchema))),
      managedBy: s.optional(s.lazy(() => managedByVariantWescraSchema)),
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
