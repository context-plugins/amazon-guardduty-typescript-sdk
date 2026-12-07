import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationDetailsSchema, type OrganizationDetails } from "./organization-details.js";

export type GetOrganizationStatisticsResponse = {
  organizationDetails?: OrganizationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationStatisticsResponseSchema: Schema<GetOrganizationStatisticsResponse> =
  s.object<GetOrganizationStatisticsResponse>(
    {
      organizationDetails: s.optional(s.lazy(() => organizationDetailsSchema)),
      _keysMap: {
        organizationDetails: "OrganizationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
