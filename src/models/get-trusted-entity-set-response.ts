import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatAmazonGuardDutyTrustedentitysetApiSchema,
  type FormatAmazonGuardDutyTrustedentitysetApi,
} from "./format-amazon-guard-duty-trustedentityset-api.js";
import {
  statusAmazonGuardDutyTrustedentitysetApiSchema,
  type StatusAmazonGuardDutyTrustedentitysetApi,
} from "./status-amazon-guard-duty-trustedentityset-api.js";

export type GetTrustedEntitySetResponse = {
  /** The name of the threat entity set associated with the specified trustedEntitySetId. */
  name: string;
  /** The format of the file that contains the trusted entity set. */
  format: FormatAmazonGuardDutyTrustedentitysetApi;
  /** The URI of the file that contains the trusted entity set. */
  location: string;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /** The status of the associated trusted entity set. */
  status: StatusAmazonGuardDutyTrustedentitysetApi;
  /** The tags associated with trusted entity set resource. */
  tags?: Record<string, string>;
  /** The timestamp when the associated trusted entity set was created. */
  createdAt?: Date;
  /** The timestamp when the associated trusted entity set was updated. */
  updatedAt?: Date;
  /** The error details when the status is shown as ERROR. */
  errorDetails?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrustedEntitySetResponseSchema: Schema<GetTrustedEntitySetResponse> =
  s.object<GetTrustedEntitySetResponse>(
    {
      name: s.string(),
      format: formatAmazonGuardDutyTrustedentitysetApiSchema,
      location: s.string(),
      expectedBucketOwner: s.optional(s.string()),
      status: statusAmazonGuardDutyTrustedentitysetApiSchema,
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
