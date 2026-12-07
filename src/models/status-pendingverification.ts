import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the publishing destination. */
export const StatusPendingverification = {
  PendingVerification: "PENDING_VERIFICATION",
  Publishing: "PUBLISHING",
  UnableToPublishFixDestinationProperty: "UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY",
  Stopped: "STOPPED",
} as const;
export type StatusPendingverification =
  | (typeof StatusPendingverification)[keyof typeof StatusPendingverification]
  | (string & {});

export const statusPendingverificationSchema: EnumSchema<StatusPendingverification> =
  s.enumOf<StatusPendingverification>(StatusPendingverification);
