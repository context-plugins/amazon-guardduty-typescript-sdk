import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data source type that generated usage. */
export const DataSourceAmazonGuardDutyDetectorApi = {
  FlowLogs: "FLOW_LOGS",
  CloudTrail: "CLOUD_TRAIL",
  DnsLogs: "DNS_LOGS",
  S3Logs: "S3_LOGS",
  KubernetesAuditLogs: "KUBERNETES_AUDIT_LOGS",
  Ec2MalwareScan: "EC2_MALWARE_SCAN",
} as const;
export type DataSourceAmazonGuardDutyDetectorApi =
  | (typeof DataSourceAmazonGuardDutyDetectorApi)[keyof typeof DataSourceAmazonGuardDutyDetectorApi]
  | (string & {});

export const dataSourceAmazonGuardDutyDetectorApiSchema: EnumSchema<DataSourceAmazonGuardDutyDetectorApi> =
  s.enumOf<DataSourceAmazonGuardDutyDetectorApi>(DataSourceAmazonGuardDutyDetectorApi);
