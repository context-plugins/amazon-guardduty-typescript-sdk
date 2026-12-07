import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceFreeTrialSchema, type DataSourceFreeTrial } from "./data-source-free-trial.js";
import {
  kubernetesDataSourceFreeTrialSchema,
  type KubernetesDataSourceFreeTrial,
} from "./kubernetes-data-source-free-trial.js";
import {
  malwareProtectionDataSourceFreeTrialSchema,
  type MalwareProtectionDataSourceFreeTrial,
} from "./malware-protection-data-source-free-trial.js";

export type DataSourcesFreeTrial = {
  cloudTrail?: DataSourceFreeTrial;
  dnsLogs?: DataSourceFreeTrial;
  flowLogs?: DataSourceFreeTrial;
  s3Logs?: DataSourceFreeTrial;
  kubernetes?: KubernetesDataSourceFreeTrial;
  malwareProtection?: MalwareProtectionDataSourceFreeTrial;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourcesFreeTrialSchema: Schema<DataSourcesFreeTrial> = s.object<DataSourcesFreeTrial>(
  {
    cloudTrail: s.optional(s.lazy(() => dataSourceFreeTrialSchema)),
    dnsLogs: s.optional(s.lazy(() => dataSourceFreeTrialSchema)),
    flowLogs: s.optional(s.lazy(() => dataSourceFreeTrialSchema)),
    s3Logs: s.optional(s.lazy(() => dataSourceFreeTrialSchema)),
    kubernetes: s.optional(s.lazy(() => kubernetesDataSourceFreeTrialSchema)),
    malwareProtection: s.optional(s.lazy(() => malwareProtectionDataSourceFreeTrialSchema)),
    _keysMap: {
      cloudTrail: "CloudTrail",
      dnsLogs: "DnsLogs",
      flowLogs: "FlowLogs",
      s3Logs: "S3Logs",
      kubernetes: "Kubernetes",
      malwareProtection: "MalwareProtection",
    },
  },
  { additionalProperties: s.json() },
);
