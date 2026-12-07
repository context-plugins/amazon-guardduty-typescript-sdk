import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { statusGetIpSetResponseSchema, type StatusGetIpSetResponse } from "./status-get-ip-set-response.js";

export type GetIpSetResponse = {
  /** The user-friendly name for the IPSet. */
  name: string;
  /** The format of the file that contains the IPSet. */
  format: Format;
  /** The URI of the file that contains the IPSet. */
  location: string;
  /** The status of IPSet file that was uploaded. */
  status: StatusGetIpSetResponse;
  /** The tags of the IPSet resource. */
  tags?: Record<string, string>;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter. This field appears in the response only if it was provided during IPSet creation or
   * update.
   */
  expectedBucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpSetResponseSchema: Schema<GetIpSetResponse> = s.object<GetIpSetResponse>(
  {
    name: s.string(),
    format: formatSchema,
    location: s.string(),
    status: statusGetIpSetResponseSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    expectedBucketOwner: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      format: "Format",
      location: "Location",
      status: "Status",
      tags: "Tags",
      expectedBucketOwner: "ExpectedBucketOwner",
    },
  },
  { additionalProperties: s.json() },
);
