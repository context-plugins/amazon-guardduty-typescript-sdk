import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the feature that will be configured for the organization. */
export const NameOrganizationFeatureConfiguration = {
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  RuntimeMonitoring: "RUNTIME_MONITORING",
  AiProtection: "AI_PROTECTION",
} as const;
export type NameOrganizationFeatureConfiguration =
  | (typeof NameOrganizationFeatureConfiguration)[keyof typeof NameOrganizationFeatureConfiguration]
  | (string & {});

export const nameOrganizationFeatureConfigurationSchema: EnumSchema<NameOrganizationFeatureConfiguration> =
  s.enumOf<NameOrganizationFeatureConfiguration>(NameOrganizationFeatureConfiguration);
