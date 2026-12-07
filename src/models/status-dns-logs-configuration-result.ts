import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether DNS logs is enabled as a data source. */
export const StatusDnsLogsConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusDnsLogsConfigurationResult =
  | (typeof StatusDnsLogsConfigurationResult)[keyof typeof StatusDnsLogsConfigurationResult]
  | (string & {});

export const statusDnsLogsConfigurationResultSchema: EnumSchema<StatusDnsLogsConfigurationResult> =
  s.enumOf<StatusDnsLogsConfigurationResult>(StatusDnsLogsConfigurationResult);
