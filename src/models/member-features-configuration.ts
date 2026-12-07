import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAdditionalConfigurationSchema,
  type MemberAdditionalConfiguration,
} from "./member-additional-configuration.js";
import {
  nameMemberFeaturesConfigurationSchema,
  type NameMemberFeaturesConfiguration,
} from "./name-member-features-configuration.js";
import { statusVariantOvrfnhSchema, type StatusVariantOvrfnh } from "./status-variant-ovrfnh.js";

export type MemberFeaturesConfiguration = {
  /** The name of the feature. */
  name?: NameMemberFeaturesConfiguration;
  /** The status of the feature. */
  status?: StatusVariantOvrfnh;
  /** Additional configuration of the feature for the member account. */
  additionalConfiguration?: MemberAdditionalConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberFeaturesConfigurationSchema: Schema<MemberFeaturesConfiguration> =
  s.object<MemberFeaturesConfiguration>(
    {
      name: s.optional(s.lazy(() => nameMemberFeaturesConfigurationSchema)),
      status: s.optional(s.lazy(() => statusVariantOvrfnhSchema)),
      additionalConfiguration: s.optional(s.array(s.lazy(() => memberAdditionalConfigurationSchema))),
      _keysMap: {
        name: "Name",
        status: "Status",
        additionalConfiguration: "AdditionalConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
