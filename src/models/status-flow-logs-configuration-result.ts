import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether VPC flow logs is enabled as a data source. */
export const StatusFlowLogsConfigurationResult = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusFlowLogsConfigurationResult =
  | (typeof StatusFlowLogsConfigurationResult)[keyof typeof StatusFlowLogsConfigurationResult]
  | (string & {});

export const statusFlowLogsConfigurationResultSchema: EnumSchema<StatusFlowLogsConfigurationResult> =
  s.enumOf<StatusFlowLogsConfigurationResult>(StatusFlowLogsConfigurationResult);
