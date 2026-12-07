import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationKubernetesConfigurationSchema,
  type OrganizationKubernetesConfiguration,
} from "./organization-kubernetes-configuration.js";
import {
  organizationMalwareProtectionConfigurationSchema,
  type OrganizationMalwareProtectionConfiguration,
} from "./organization-malware-protection-configuration.js";
import {
  organizationS3LogsConfigurationSchema,
  type OrganizationS3LogsConfiguration,
} from "./organization-s3-logs-configuration.js";

export type OrganizationDataSourceConfigurations = {
  s3Logs?: OrganizationS3LogsConfiguration;
  kubernetes?: OrganizationKubernetesConfiguration;
  malwareProtection?: OrganizationMalwareProtectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationDataSourceConfigurationsSchema: Schema<OrganizationDataSourceConfigurations> =
  s.object<OrganizationDataSourceConfigurations>(
    {
      s3Logs: s.optional(s.lazy(() => organizationS3LogsConfigurationSchema)),
      kubernetes: s.optional(s.lazy(() => organizationKubernetesConfigurationSchema)),
      malwareProtection: s.optional(s.lazy(() => organizationMalwareProtectionConfigurationSchema)),
      _keysMap: {
        s3Logs: "S3Logs",
        kubernetes: "Kubernetes",
        malwareProtection: "MalwareProtection",
      },
    },
    { additionalProperties: s.json() },
  );
