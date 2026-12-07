import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kubernetesConfigurationSchema, type KubernetesConfiguration } from "./kubernetes-configuration.js";
import {
  malwareProtectionConfigurationSchema,
  type MalwareProtectionConfiguration,
} from "./malware-protection-configuration.js";
import { s3LogsConfigurationSchema, type S3LogsConfiguration } from "./s3-logs-configuration.js";

export type DataSourceConfigurations = {
  s3Logs?: S3LogsConfiguration;
  kubernetes?: KubernetesConfiguration;
  malwareProtection?: MalwareProtectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationsSchema: Schema<DataSourceConfigurations> =
  s.object<DataSourceConfigurations>(
    {
      s3Logs: s.optional(s.lazy(() => s3LogsConfigurationSchema)),
      kubernetes: s.optional(s.lazy(() => kubernetesConfigurationSchema)),
      malwareProtection: s.optional(s.lazy(() => malwareProtectionConfigurationSchema)),
      _keysMap: {
        s3Logs: "S3Logs",
        kubernetes: "Kubernetes",
        malwareProtection: "MalwareProtection",
      },
    },
    { additionalProperties: s.json() },
  );
