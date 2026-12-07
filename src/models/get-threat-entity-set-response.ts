import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatAmazonGuardDutyThreatentitysetApiSchema,
  type FormatAmazonGuardDutyThreatentitysetApi,
} from "./format-amazon-guard-duty-threatentityset-api.js";
import {
  statusAmazonGuardDutyThreatentitysetApiSchema,
  type StatusAmazonGuardDutyThreatentitysetApi,
} from "./status-amazon-guard-duty-threatentityset-api.js";

export type GetThreatEntitySetResponse = {
  /** The name of the threat entity set associated with the specified threatEntitySetId. */
  name: string;
  /** The format of the file that contains the threat entity set. */
  format: FormatAmazonGuardDutyThreatentitysetApi;
  /** The URI of the file that contains the threat entity set. */
  location: string;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /** The status of the associated threat entity set. */
  status: StatusAmazonGuardDutyThreatentitysetApi;
  /** The tags associated with the threat entity set resource. */
  tags?: Record<string, string>;
  /** The timestamp when the associated threat entity set was created. */
  createdAt?: Date;
  /** The timestamp when the associated threat entity set was updated. */
  updatedAt?: Date;
  /** The error details when the status is shown as ERROR. */
  errorDetails?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getThreatEntitySetResponseSchema: Schema<GetThreatEntitySetResponse> =
  s.object<GetThreatEntitySetResponse>(
    {
      name: s.string(),
      format: formatAmazonGuardDutyThreatentitysetApiSchema,
      location: s.string(),
      expectedBucketOwner: s.optional(s.string()),
      status: statusAmazonGuardDutyThreatentitysetApiSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      errorDetails: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        format: "Format",
        location: "Location",
        expectedBucketOwner: "ExpectedBucketOwner",
        status: "Status",
        tags: "Tags",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        errorDetails: "ErrorDetails",
      },
    },
    { additionalProperties: s.json() },
  );
