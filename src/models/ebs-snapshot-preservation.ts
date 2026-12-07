import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enum value representing possible snapshot preservation settings. */
export const EbsSnapshotPreservation = {
  NoRetention: "NO_RETENTION",
  RetentionWithFinding: "RETENTION_WITH_FINDING",
} as const;
export type EbsSnapshotPreservation =
  | (typeof EbsSnapshotPreservation)[keyof typeof EbsSnapshotPreservation]
  | (string & {});

export const ebsSnapshotPreservationSchema: EnumSchema<EbsSnapshotPreservation> =
  s.enumOf<EbsSnapshotPreservation>(EbsSnapshotPreservation);
