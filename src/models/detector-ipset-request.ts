import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type DetectorIpsetRequest = {
  /**
   * The user-friendly name to identify the IPSet. Allowed characters are alphanumeric, whitespace,
   * dash (-), and underscores (_).
   */
  name: string;
  /** The format of the file that contains the IPSet. */
  format: Format;
  /** The URI of the file that contains the IPSet. */
  location: string;
  /** A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet. */
  activate: boolean;
  /** The idempotency token for the create request. */
  clientToken?: string;
  /** The tags to be added to a new IP set resource. */
  tags?: Record<string, string>;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorIpsetRequestSchema: Schema<DetectorIpsetRequest> = s.object<DetectorIpsetRequest>(
  {
    name: s.string(),
    format: formatSchema,
    location: s.string(),
    activate: s.boolean(),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    expectedBucketOwner: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      format: "Format",
      location: "Location",
      activate: "Activate",
      clientToken: "ClientToken",
      tags: "Tags",
      expectedBucketOwner: "ExpectedBucketOwner",
    },
  },
  { additionalProperties: s.json() },
);
