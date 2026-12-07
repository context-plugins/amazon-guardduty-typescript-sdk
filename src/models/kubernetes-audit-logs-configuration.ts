import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KubernetesAuditLogsConfiguration = {
  /** The status of Kubernetes audit logs as a data source. */
  enable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesAuditLogsConfigurationSchema: Schema<KubernetesAuditLogsConfiguration> =
  s.object<KubernetesAuditLogsConfiguration>(
    {
      enable: s.boolean(),
      _keysMap: {
        enable: "Enable",
      },
    },
    { additionalProperties: s.json() },
  );
