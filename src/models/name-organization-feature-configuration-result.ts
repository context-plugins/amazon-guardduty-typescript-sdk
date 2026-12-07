import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the feature that is configured for the member accounts within the organization. */
export const NameOrganizationFeatureConfigurationResult = {
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  RuntimeMonitoring: "RUNTIME_MONITORING",
  AiProtection: "AI_PROTECTION",
} as const;
export type NameOrganizationFeatureConfigurationResult =
  | (typeof NameOrganizationFeatureConfigurationResult)[keyof typeof NameOrganizationFeatureConfigurationResult]
  | (string & {});

export const nameOrganizationFeatureConfigurationResultSchema: EnumSchema<NameOrganizationFeatureConfigurationResult> =
  s.enumOf<NameOrganizationFeatureConfigurationResult>(NameOrganizationFeatureConfigurationResult);
