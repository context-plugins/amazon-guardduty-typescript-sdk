import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationKubernetesAuditLogsConfigurationResult = {
  /**
   * Whether Kubernetes audit logs data source should be auto-enabled for new members joining the
   * organization.
   */
  autoEnable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationKubernetesAuditLogsConfigurationResultSchema: Schema<OrganizationKubernetesAuditLogsConfigurationResult> =
  s.object<OrganizationKubernetesAuditLogsConfigurationResult>(
    {
      autoEnable: s.boolean(),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
