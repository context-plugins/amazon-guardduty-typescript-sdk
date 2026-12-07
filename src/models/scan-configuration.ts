import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incrementalScanDetailsSchema, type IncrementalScanDetails } from "./incremental-scan-details.js";
import {
  scanConfigurationRecoveryPointSchema,
  type ScanConfigurationRecoveryPoint,
} from "./scan-configuration-recovery-point.js";
import { triggerDetailsSchema, type TriggerDetails } from "./trigger-details.js";

export type ScanConfiguration = {
  /**
   * Amazon Resource Name (ARN) of the IAM role that should contain the required permissions for the
   * scan.
   */
  role?: string;
  triggerDetails?: TriggerDetails;
  incrementalScanDetails?: IncrementalScanDetails;
  recoveryPoint?: ScanConfigurationRecoveryPoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanConfigurationSchema: Schema<ScanConfiguration> = s.object<ScanConfiguration>(
  {
    role: s.optional(s.string()),
    triggerDetails: s.optional(s.lazy(() => triggerDetailsSchema)),
    incrementalScanDetails: s.optional(s.lazy(() => incrementalScanDetailsSchema)),
    recoveryPoint: s.optional(s.lazy(() => scanConfigurationRecoveryPointSchema)),
    _keysMap: {
      role: "Role",
      triggerDetails: "TriggerDetails",
      incrementalScanDetails: "IncrementalScanDetails",
      recoveryPoint: "RecoveryPoint",
    },
  },
  { additionalProperties: s.json() },
);
