import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageResourceDetailsSchema, type CoverageResourceDetails } from "./coverage-resource-details.js";
import { coverageStatusSchema, type CoverageStatus } from "./coverage-status.js";

export type CoverageResource = {
  /** The unique ID of the resource. */
  resourceId?: string;
  /** The unique ID of the GuardDuty detector associated with the resource. */
  detectorId?: string;
  /** The unique ID of the Amazon Web Services account. */
  accountId?: string;
  resourceDetails?: CoverageResourceDetails;
  /** Represents the status of the EKS cluster coverage. */
  coverageStatus?: CoverageStatus;
  /** Represents the reason why a coverage status was UNHEALTHY for the EKS cluster. */
  issue?: string;
  /**
   * The timestamp at which the coverage details for the resource were last updated. This is in UTC
   * format.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageResourceSchema: Schema<CoverageResource> = s.object<CoverageResource>(
  {
    resourceId: s.optional(s.string()),
    detectorId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    resourceDetails: s.optional(s.lazy(() => coverageResourceDetailsSchema)),
    coverageStatus: s.optional(s.lazy(() => coverageStatusSchema)),
    issue: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      resourceId: "ResourceId",
      detectorId: "DetectorId",
      accountId: "AccountId",
      resourceDetails: "ResourceDetails",
      coverageStatus: "CoverageStatus",
      issue: "Issue",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
