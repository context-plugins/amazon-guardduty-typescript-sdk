import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationPropertiesSchema, type DestinationProperties } from "./destination-properties.js";

export type DetectorPublishingDestinationRequest = {
  /**
   * The type of resource for the publishing destination. Currently only Amazon S3 buckets are
   * supported.
   *
   * @default "S3"
   */
  destinationType?: "S3";
  destinationProperties: DestinationProperties;
  /** The idempotency token for the request. */
  clientToken?: string;
  /** The tags to be added to a new publishing destination resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorPublishingDestinationRequestSchema: Schema<DetectorPublishingDestinationRequest> =
  s.object<DetectorPublishingDestinationRequest>(
    {
      destinationType: s.defaulted(s.literal("S3"), "S3"),
      destinationProperties: destinationPropertiesSchema,
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        destinationType: "DestinationType",
        destinationProperties: "DestinationProperties",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
