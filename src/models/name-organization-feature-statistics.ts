import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Name of the feature. */
export const NameOrganizationFeatureStatistics = {
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  RuntimeMonitoring: "RUNTIME_MONITORING",
  AiProtection: "AI_PROTECTION",
} as const;
export type NameOrganizationFeatureStatistics =
  | (typeof NameOrganizationFeatureStatistics)[keyof typeof NameOrganizationFeatureStatistics]
  | (string & {});

export const nameOrganizationFeatureStatisticsSchema: EnumSchema<NameOrganizationFeatureStatistics> =
  s.enumOf<NameOrganizationFeatureStatistics>(NameOrganizationFeatureStatistics);
