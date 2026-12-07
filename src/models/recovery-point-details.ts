import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scanConfigurationContinuousScanDetailsSchema,
  type ScanConfigurationContinuousScanDetails,
} from "./scan-configuration-continuous-scan-details.js";

export type RecoveryPointDetails = {
  /** The Amazon Resource Name (ARN) of the recovery point. */
  recoveryPointArn?: string;
  /** The name of the backup vault containing the recovery point. */
  backupVaultName?: string;
  continuousScanDetails?: ScanConfigurationContinuousScanDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recoveryPointDetailsSchema: Schema<RecoveryPointDetails> = s.object<RecoveryPointDetails>(
  {
    recoveryPointArn: s.optional(s.string()),
    backupVaultName: s.optional(s.string()),
    continuousScanDetails: s.optional(s.lazy(() => scanConfigurationContinuousScanDetailsSchema)),
    _keysMap: {
      recoveryPointArn: "RecoveryPointArn",
      backupVaultName: "BackupVaultName",
      continuousScanDetails: "ContinuousScanDetails",
    },
  },
  { additionalProperties: s.json() },
);
