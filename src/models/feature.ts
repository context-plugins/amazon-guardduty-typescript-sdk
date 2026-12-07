import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Features by which you can generate the usage statistics. RDS_LOGIN_EVENTS is currently not
 * supported with topAccountsByFeature.
 */
export const Feature = {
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
export type Feature = (typeof Feature)[keyof typeof Feature] | (string & {});

export const featureSchema: EnumSchema<Feature> = s.enumOf<Feature>(Feature);
