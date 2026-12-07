import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { continuousScanDetailsSchema, type ContinuousScanDetails } from "./continuous-scan-details.js";

export type RecoveryPoint = {
  /**
   * The name of the Amazon Web Services Backup vault that contains the name of the recovery point
   * to be scanned.
   */
  backupVaultName: string;
  continuousScanDetails?: ContinuousScanDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recoveryPointSchema: Schema<RecoveryPoint> = s.object<RecoveryPoint>(
  {
    backupVaultName: s.string(),
    continuousScanDetails: s.optional(s.lazy(() => continuousScanDetailsSchema)),
    _keysMap: {
      backupVaultName: "BackupVaultName",
      continuousScanDetails: "ContinuousScanDetails",
    },
  },
  { additionalProperties: s.json() },
);
