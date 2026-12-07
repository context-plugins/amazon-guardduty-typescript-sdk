import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A value that describes whether Kubernetes audit logs are enabled as a data source. */
export const StatusKubernetesAuditLogsConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusKubernetesAuditLogsConfigurationResult =
  | (typeof StatusKubernetesAuditLogsConfigurationResult)[keyof typeof StatusKubernetesAuditLogsConfigurationResult]
  | (string & {});

export const statusKubernetesAuditLogsConfigurationResultSchema: EnumSchema<StatusKubernetesAuditLogsConfigurationResult> =
  s.enumOf<StatusKubernetesAuditLogsConfigurationResult>(StatusKubernetesAuditLogsConfigurationResult);
