import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudTrailConfigurationResultSchema,
  type CloudTrailConfigurationResult,
} from "./cloud-trail-configuration-result.js";
import {
  dnsLogsConfigurationResultSchema,
  type DnsLogsConfigurationResult,
} from "./dns-logs-configuration-result.js";
import {
  flowLogsConfigurationResultSchema,
  type FlowLogsConfigurationResult,
} from "./flow-logs-configuration-result.js";
import {
  kubernetesConfigurationResultSchema,
  type KubernetesConfigurationResult,
} from "./kubernetes-configuration-result.js";
import {
  malwareProtectionConfigurationResultSchema,
  type MalwareProtectionConfigurationResult,
} from "./malware-protection-configuration-result.js";
import {
  s3LogsConfigurationResultSchema,
  type S3LogsConfigurationResult,
} from "./s3-logs-configuration-result.js";

export type DataSourceConfigurationsResult = {
  cloudTrail: CloudTrailConfigurationResult;
  dnsLogs: DnsLogsConfigurationResult;
  flowLogs: FlowLogsConfigurationResult;
  s3Logs: S3LogsConfigurationResult;
  kubernetes?: KubernetesConfigurationResult;
  malwareProtection?: MalwareProtectionConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationsResultSchema: Schema<DataSourceConfigurationsResult> =
  s.object<DataSourceConfigurationsResult>(
    {
      cloudTrail: cloudTrailConfigurationResultSchema,
      dnsLogs: dnsLogsConfigurationResultSchema,
      flowLogs: flowLogsConfigurationResultSchema,
      s3Logs: s3LogsConfigurationResultSchema,
      kubernetes: s.optional(s.lazy(() => kubernetesConfigurationResultSchema)),
      malwareProtection: s.optional(s.lazy(() => malwareProtectionConfigurationResultSchema)),
      _keysMap: {
        cloudTrail: "CloudTrail",
        dnsLogs: "DNSLogs",
        flowLogs: "FlowLogs",
        s3Logs: "S3Logs",
        kubernetes: "Kubernetes",
        malwareProtection: "MalwareProtection",
      },
    },
    { additionalProperties: s.json() },
  );
