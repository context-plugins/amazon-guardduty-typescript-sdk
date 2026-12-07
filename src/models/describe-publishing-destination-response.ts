import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationPropertiesSchema, type DestinationProperties } from "./destination-properties.js";
import {
  statusPendingverificationSchema,
  type StatusPendingverification,
} from "./status-pendingverification.js";

export type DescribePublishingDestinationResponse = {
  /** The ID of the publishing destination. */
  destinationId: string;
  /**
   * The type of publishing destination. Currently, only Amazon S3 buckets are supported.
   *
   * @default "S3"
   */
  destinationType?: "S3";
  /** The status of the publishing destination. */
  status: StatusPendingverification;
  /**
   * The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings
   * to the destination.
   */
  publishingFailureStartTimestamp: number;
  destinationProperties: DestinationProperties;
  /** The tags of the publishing destination resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePublishingDestinationResponseSchema: Schema<DescribePublishingDestinationResponse> =
  s.object<DescribePublishingDestinationResponse>(
    {
      destinationId: s.string(),
      destinationType: s.defaulted(s.literal("S3"), "S3"),
      status: statusPendingverificationSchema,
      publishingFailureStartTimestamp: s.int(),
      destinationProperties: destinationPropertiesSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        destinationId: "DestinationId",
        destinationType: "DestinationType",
        status: "Status",
        publishingFailureStartTimestamp: "PublishingFailureStartTimestamp",
        destinationProperties: "DestinationProperties",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
