import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the signal used to identify an attack sequence. Signals can be GuardDuty findings or
 * activities observed in data sources that GuardDuty monitors. For more information, see
 * Foundational data sources in the Amazon GuardDuty User Guide. A signal type can be one of the
 * valid values listed in this API. Here are the related descriptions: FINDING - Individually
 * generated GuardDuty finding. CLOUD_TRAIL - Activity observed from CloudTrail logs S3_DATA_EVENTS
 * - Activity observed from CloudTrail data events for S3. Activities associated with this type will
 * show up only when you have enabled G
 */
export const TypeSignal = {
  Finding: "FINDING",
  CloudTrail: "CLOUD_TRAIL",
  S3DataEvents: "S3_DATA_EVENTS",
  EksAuditLogs: "EKS_AUDIT_LOGS",
  FlowLogs: "FLOW_LOGS",
  DnsLogs: "DNS_LOGS",
  RuntimeMonitoring: "RUNTIME_MONITORING",
} as const;
export type TypeSignal = (typeof TypeSignal)[keyof typeof TypeSignal] | (string & {});

export const typeSignalSchema: EnumSchema<TypeSignal> = s.enumOf<TypeSignal>(TypeSignal);
