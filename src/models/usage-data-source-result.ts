import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceAmazonGuardDutyDetectorApiSchema,
  type DataSourceAmazonGuardDutyDetectorApi,
} from "./data-source-amazon-guard-duty-detector-api.js";
import { totalSchema, type Total } from "./total.js";

export type UsageDataSourceResult = {
  /** The data source type that generated usage. */
  dataSource?: DataSourceAmazonGuardDutyDetectorApi;
  total?: Total;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageDataSourceResultSchema: Schema<UsageDataSourceResult> = s.object<UsageDataSourceResult>(
  {
    dataSource: s.optional(s.lazy(() => dataSourceAmazonGuardDutyDetectorApiSchema)),
    total: s.optional(s.lazy(() => totalSchema)),
    _keysMap: {
      dataSource: "DataSource",
      total: "Total",
    },
  },
  { additionalProperties: s.json() },
);
