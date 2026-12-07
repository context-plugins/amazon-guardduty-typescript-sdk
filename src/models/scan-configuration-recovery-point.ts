import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scanConfigurationContinuousScanDetailsSchema,
  type ScanConfigurationContinuousScanDetails,
} from "./scan-configuration-continuous-scan-details.js";

export type ScanConfigurationRecoveryPoint = {
  /**
   * The name of the Amazon Web Services Backup vault that contains the recovery point for the
   * scanned.
   */
  backupVaultName?: string;
  continuousScanDetails?: ScanConfigurationContinuousScanDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanConfigurationRecoveryPointSchema: Schema<ScanConfigurationRecoveryPoint> =
  s.object<ScanConfigurationRecoveryPoint>(
    {
      backupVaultName: s.optional(s.string()),
      continuousScanDetails: s.optional(s.lazy(() => scanConfigurationContinuousScanDetailsSchema)),
      _keysMap: {
        backupVaultName: "BackupVaultName",
        continuousScanDetails: "ContinuousScanDetails",
      },
    },
    { additionalProperties: s.json() },
  );
