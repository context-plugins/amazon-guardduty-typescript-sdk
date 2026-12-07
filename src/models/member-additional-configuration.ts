import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameEksaddonmanagementSchema, type NameEksaddonmanagement } from "./name-eksaddonmanagement.js";
import { statusVariantHrinmnSchema, type StatusVariantHrinmn } from "./status-variant-hrinmn.js";

export type MemberAdditionalConfiguration = {
  /** Name of the additional configuration. */
  name?: NameEksaddonmanagement;
  /** Status of the additional configuration. */
  status?: StatusVariantHrinmn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAdditionalConfigurationSchema: Schema<MemberAdditionalConfiguration> =
  s.object<MemberAdditionalConfiguration>(
    {
      name: s.optional(s.lazy(() => nameEksaddonmanagementSchema)),
      status: s.optional(s.lazy(() => statusVariantHrinmnSchema)),
      _keysMap: {
        name: "Name",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
