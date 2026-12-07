import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the name of the feature that is enabled for the detector. */
export const NameMemberFeaturesConfigurationResult = {
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  EbsMalwareProtection: "EBS_MALWARE_PROTECTION",
  RdsLoginEvents: "RDS_LOGIN_EVENTS",
  LambdaNetworkLogs: "LAMBDA_NETWORK_LOGS",
  EksRuntimeMonitoring: "EKS_RUNTIME_MONITORING",
  RuntimeMonitoring: "RUNTIME_MONITORING",
  AiProtection: "AI_PROTECTION",
} as const;
export type NameMemberFeaturesConfigurationResult =
  | (typeof NameMemberFeaturesConfigurationResult)[keyof typeof NameMemberFeaturesConfigurationResult]
  | (string & {});

export const nameMemberFeaturesConfigurationResultSchema: EnumSchema<NameMemberFeaturesConfigurationResult> =
  s.enumOf<NameMemberFeaturesConfigurationResult>(NameMemberFeaturesConfigurationResult);
