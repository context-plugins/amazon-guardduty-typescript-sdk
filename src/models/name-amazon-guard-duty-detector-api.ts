import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the feature for which the free trial is configured. */
export const NameAmazonGuardDutyDetectorApi = {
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
  AiProtection: "AI_PROTECTION",
} as const;
export type NameAmazonGuardDutyDetectorApi =
  | (typeof NameAmazonGuardDutyDetectorApi)[keyof typeof NameAmazonGuardDutyDetectorApi]
  | (string & {});

export const nameAmazonGuardDutyDetectorApiSchema: EnumSchema<NameAmazonGuardDutyDetectorApi> =
  s.enumOf<NameAmazonGuardDutyDetectorApi>(NameAmazonGuardDutyDetectorApi);
