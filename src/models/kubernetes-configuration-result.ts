import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kubernetesAuditLogsConfigurationResultSchema,
  type KubernetesAuditLogsConfigurationResult,
} from "./kubernetes-audit-logs-configuration-result.js";

export type KubernetesConfigurationResult = {
  auditLogs: KubernetesAuditLogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesConfigurationResultSchema: Schema<KubernetesConfigurationResult> =
  s.object<KubernetesConfigurationResult>(
    {
      auditLogs: kubernetesAuditLogsConfigurationResultSchema,
      _keysMap: {
        auditLogs: "AuditLogs",
      },
    },
    { additionalProperties: s.json() },
  );
