import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationKubernetesAuditLogsConfigurationResultSchema,
  type OrganizationKubernetesAuditLogsConfigurationResult,
} from "./organization-kubernetes-audit-logs-configuration-result.js";

export type OrganizationKubernetesConfigurationResult = {
  auditLogs: OrganizationKubernetesAuditLogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationKubernetesConfigurationResultSchema: Schema<OrganizationKubernetesConfigurationResult> =
  s.object<OrganizationKubernetesConfigurationResult>(
    {
      auditLogs: organizationKubernetesAuditLogsConfigurationResultSchema,
      _keysMap: {
        auditLogs: "AuditLogs",
      },
    },
    { additionalProperties: s.json() },
  );
