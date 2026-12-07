import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the name of the feature that can be enabled for the detector. */
export const NameDetectorFeatureConfigurationResult = {
  FlowLogs: "FLOW_LOGS",
  CloudTrail: "CLOUD_TRAIL",
  DnsLogs: "DNS_LOGS",
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  RuntimeMonitoring: "RUNTIME_MONITORING",
  AiProtection: "AI_PROTECTION",
  AiAnalyst: "AI_ANALYST",
} as const;
export type NameDetectorFeatureConfigurationResult =
  | (typeof NameDetectorFeatureConfigurationResult)[keyof typeof NameDetectorFeatureConfigurationResult]
  | (string & {});

export const nameDetectorFeatureConfigurationResultSchema: EnumSchema<NameDetectorFeatureConfigurationResult> =
  s.enumOf<NameDetectorFeatureConfigurationResult>(NameDetectorFeatureConfigurationResult);
