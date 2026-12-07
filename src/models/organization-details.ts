import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationStatisticsSchema, type OrganizationStatistics } from "./organization-statistics.js";

export type OrganizationDetails = {
  /** The timestamp at which the organization statistics was last updated. This is in UTC format. */
  updatedAt?: Date;
  organizationStatistics?: OrganizationStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationDetailsSchema: Schema<OrganizationDetails> = s.object<OrganizationDetails>(
  {
    updatedAt: s.optional(s.dateTime()),
    organizationStatistics: s.optional(s.lazy(() => organizationStatisticsSchema)),
    _keysMap: {
      updatedAt: "UpdatedAt",
      organizationStatistics: "OrganizationStatistics",
    },
  },
  { additionalProperties: s.json() },
);
