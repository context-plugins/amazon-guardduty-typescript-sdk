import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusKubernetesAuditLogsConfigurationResultSchema,
  type StatusKubernetesAuditLogsConfigurationResult,
} from "./status-kubernetes-audit-logs-configuration-result.js";

export type KubernetesAuditLogsConfigurationResult = {
  /** A value that describes whether Kubernetes audit logs are enabled as a data source. */
  status: StatusKubernetesAuditLogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesAuditLogsConfigurationResultSchema: Schema<KubernetesAuditLogsConfigurationResult> =
  s.object<KubernetesAuditLogsConfigurationResult>(
    {
      status: statusKubernetesAuditLogsConfigurationResultSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
