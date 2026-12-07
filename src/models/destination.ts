import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusPendingverificationSchema,
  type StatusPendingverification,
} from "./status-pendingverification.js";

export type Destination = {
  /** The unique ID of the publishing destination. */
  destinationId: string;
  /**
   * The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are
   * supported.
   *
   * @default "S3"
   */
  destinationType?: "S3";
  /** The status of the publishing destination. */
  status: StatusPendingverification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    destinationId: s.string(),
    destinationType: s.defaulted(s.literal("S3"), "S3"),
    status: statusPendingverificationSchema,
    _keysMap: {
      destinationId: "DestinationId",
      destinationType: "DestinationType",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
