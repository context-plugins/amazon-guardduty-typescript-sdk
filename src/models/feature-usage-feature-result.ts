import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The feature that generated the usage cost. */
export const FeatureUsageFeatureResult = {
  FlowLogs: "FLOW_LOGS",
  CloudTrail: "CLOUD_TRAIL",
  DnsLogs: "DNS_LOGS",
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  Ec2RuntimeMonitoring: "EC2_RUNTIME_MONITORING",
  FargateRuntimeMonitoring: "FARGATE_RUNTIME_MONITORING",
  RdsDbiProtectionProvisioned: "RDS_DBI_PROTECTION_PROVISIONED",
  RdsDbiProtectionServerless: "RDS_DBI_PROTECTION_SERVERLESS",
  RdsDbiProtectionLimitless: "RDS_DBI_PROTECTION_LIMITLESS",
  RdsDataActivityDbiProtectionProvisioned: "RDS_DATA_ACTIVITY_DBI_PROTECTION_PROVISIONED",
  RdsDataActivityDbiProtectionServerless: "RDS_DATA_ACTIVITY_DBI_PROTECTION_SERVERLESS",
  RdsDataActivityDbiProtectionLimitless: "RDS_DATA_ACTIVITY_DBI_PROTECTION_LIMITLESS",
  AiProtection: "AI_PROTECTION",
} as const;
export type FeatureUsageFeatureResult =
  | (typeof FeatureUsageFeatureResult)[keyof typeof FeatureUsageFeatureResult]
  | (string & {});

export const featureUsageFeatureResultSchema: EnumSchema<FeatureUsageFeatureResult> =
  s.enumOf<FeatureUsageFeatureResult>(FeatureUsageFeatureResult);
