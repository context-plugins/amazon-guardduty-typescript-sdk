import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationKubernetesAuditLogsConfigurationSchema,
  type OrganizationKubernetesAuditLogsConfiguration,
} from "./organization-kubernetes-audit-logs-configuration.js";

export type OrganizationKubernetesConfiguration = {
  auditLogs: OrganizationKubernetesAuditLogsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationKubernetesConfigurationSchema: Schema<OrganizationKubernetesConfiguration> =
  s.object<OrganizationKubernetesConfiguration>(
    {
      auditLogs: organizationKubernetesAuditLogsConfigurationSchema,
      _keysMap: {
        auditLogs: "AuditLogs",
      },
    },
    { additionalProperties: s.json() },
  );
