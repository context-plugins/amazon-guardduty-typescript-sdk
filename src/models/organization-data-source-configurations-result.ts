import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationKubernetesConfigurationResultSchema,
  type OrganizationKubernetesConfigurationResult,
} from "./organization-kubernetes-configuration-result.js";
import {
  organizationMalwareProtectionConfigurationResultSchema,
  type OrganizationMalwareProtectionConfigurationResult,
} from "./organization-malware-protection-configuration-result.js";
import {
  organizationS3LogsConfigurationResultSchema,
  type OrganizationS3LogsConfigurationResult,
} from "./organization-s3-logs-configuration-result.js";

export type OrganizationDataSourceConfigurationsResult = {
  s3Logs: OrganizationS3LogsConfigurationResult;
  kubernetes?: OrganizationKubernetesConfigurationResult;
  malwareProtection?: OrganizationMalwareProtectionConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationDataSourceConfigurationsResultSchema: Schema<OrganizationDataSourceConfigurationsResult> =
  s.object<OrganizationDataSourceConfigurationsResult>(
    {
      s3Logs: organizationS3LogsConfigurationResultSchema,
      kubernetes: s.optional(s.lazy(() => organizationKubernetesConfigurationResultSchema)),
      malwareProtection: s.optional(s.lazy(() => organizationMalwareProtectionConfigurationResultSchema)),
      _keysMap: {
        s3Logs: "S3Logs",
        kubernetes: "Kubernetes",
        malwareProtection: "MalwareProtection",
      },
    },
    { additionalProperties: s.json() },
  );
