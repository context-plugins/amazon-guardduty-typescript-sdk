import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatAmazonGuardDutyThreatentitysetApiSchema,
  type FormatAmazonGuardDutyThreatentitysetApi,
} from "./format-amazon-guard-duty-threatentityset-api.js";

export type DetectorThreatentitysetRequest = {
  /**
   * A user-friendly name to identify the threat entity set. The name of your list can include
   * lowercase letters, uppercase letters, numbers, dash (-), and underscore (_).
   */
  name: string;
  /** The format of the file that contains the threat entity set. */
  format: FormatAmazonGuardDutyThreatentitysetApi;
  /**
   * The URI of the file that contains the threat entity set. The format of the Location URL must be
   * a valid Amazon S3 URL format. Invalid URL formats will result in an error, regardless of
   * whether you activate the entity set or not. For more information about format of the location
   * URLs, see Format of location URL under Step 2: Adding trusted or threat intelligence data in
   * the Amazon GuardDuty User Guide.
   */
  location: string;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /**
   * A boolean value that indicates whether GuardDuty should start using the uploaded threat entity
   * set to generate findings.
   */
  activate: boolean;
  /** The idempotency token for the create request. */
  clientToken?: string;
  /** The tags to be added to a new threat entity set resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorThreatentitysetRequestSchema: Schema<DetectorThreatentitysetRequest> =
  s.object<DetectorThreatentitysetRequest>(
    {
      name: s.string(),
      format: formatAmazonGuardDutyThreatentitysetApiSchema,
      location: s.string(),
      expectedBucketOwner: s.optional(s.string()),
      activate: s.boolean(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        format: "Format",
        location: "Location",
        expectedBucketOwner: "ExpectedBucketOwner",
        activate: "Activate",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
