import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusFlowLogsConfigurationResultSchema,
  type StatusFlowLogsConfigurationResult,
} from "./status-flow-logs-configuration-result.js";

export type FlowLogsConfigurationResult = {
  /** Denotes whether VPC flow logs is enabled as a data source. */
  status: StatusFlowLogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowLogsConfigurationResultSchema: Schema<FlowLogsConfigurationResult> =
  s.object<FlowLogsConfigurationResult>(
    {
      status: statusFlowLogsConfigurationResultSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
