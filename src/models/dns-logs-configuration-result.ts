import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDnsLogsConfigurationResultSchema,
  type StatusDnsLogsConfigurationResult,
} from "./status-dns-logs-configuration-result.js";

export type DnsLogsConfigurationResult = {
  /** Denotes whether DNS logs is enabled as a data source. */
  status: StatusDnsLogsConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsLogsConfigurationResultSchema: Schema<DnsLogsConfigurationResult> =
  s.object<DnsLogsConfigurationResult>(
    {
      status: statusDnsLogsConfigurationResultSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
