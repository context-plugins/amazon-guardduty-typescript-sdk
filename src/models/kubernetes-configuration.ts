import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kubernetesAuditLogsConfigurationSchema,
  type KubernetesAuditLogsConfiguration,
} from "./kubernetes-audit-logs-configuration.js";

export type KubernetesConfiguration = {
  auditLogs: KubernetesAuditLogsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesConfigurationSchema: Schema<KubernetesConfiguration> =
  s.object<KubernetesConfiguration>(
    {
      auditLogs: kubernetesAuditLogsConfigurationSchema,
      _keysMap: {
        auditLogs: "AuditLogs",
      },
    },
    { additionalProperties: s.json() },
  );
