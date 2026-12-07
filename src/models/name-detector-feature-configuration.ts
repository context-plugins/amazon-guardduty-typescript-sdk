import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the feature. */
export const NameDetectorFeatureConfiguration = {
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
export type NameDetectorFeatureConfiguration =
  | (typeof NameDetectorFeatureConfiguration)[keyof typeof NameDetectorFeatureConfiguration]
  | (string & {});

export const nameDetectorFeatureConfigurationSchema: EnumSchema<NameDetectorFeatureConfiguration> =
  s.enumOf<NameDetectorFeatureConfiguration>(NameDetectorFeatureConfiguration);
