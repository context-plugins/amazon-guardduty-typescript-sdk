import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DataSourceUsageCriteria = {
  FlowLogs: "FLOW_LOGS",
  CloudTrail: "CLOUD_TRAIL",
  DnsLogs: "DNS_LOGS",
  S3Logs: "S3_LOGS",
  KubernetesAuditLogs: "KUBERNETES_AUDIT_LOGS",
  Ec2MalwareScan: "EC2_MALWARE_SCAN",
} as const;
export type DataSourceUsageCriteria =
  | (typeof DataSourceUsageCriteria)[keyof typeof DataSourceUsageCriteria]
  | (string & {});

export const dataSourceUsageCriteriaSchema: EnumSchema<DataSourceUsageCriteria> =
  s.enumOf<DataSourceUsageCriteria>(DataSourceUsageCriteria);
