import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedBySchema, type ManagedBy } from "./managed-by.js";
import { nameEksaddonmanagementSchema, type NameEksaddonmanagement } from "./name-eksaddonmanagement.js";
import { statusVariantHrinmnSchema, type StatusVariantHrinmn } from "./status-variant-hrinmn.js";

export type DetectorAdditionalConfigurationResult = {
  /** Name of the additional configuration. */
  name?: NameEksaddonmanagement;
  /** Status of the additional configuration. */
  status?: StatusVariantHrinmn;
  /**
   * The timestamp at which the additional configuration was last updated. This is in UTC format.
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

export const detectorAdditionalConfigurationResultSchema: Schema<DetectorAdditionalConfigurationResult> =
  s.object<DetectorAdditionalConfigurationResult>(
    {
      name: s.optional(s.lazy(() => nameEksaddonmanagementSchema)),
      status: s.optional(s.lazy(() => statusVariantHrinmnSchema)),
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
