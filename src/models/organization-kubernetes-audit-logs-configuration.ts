import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationKubernetesAuditLogsConfiguration = {
  /**
   * A value that contains information on whether Kubernetes audit logs should be enabled
   * automatically as a data source for the organization.
   */
  autoEnable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationKubernetesAuditLogsConfigurationSchema: Schema<OrganizationKubernetesAuditLogsConfiguration> =
  s.object<OrganizationKubernetesAuditLogsConfiguration>(
    {
      autoEnable: s.boolean(),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
