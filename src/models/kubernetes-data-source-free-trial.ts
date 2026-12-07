import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceFreeTrialSchema, type DataSourceFreeTrial } from "./data-source-free-trial.js";

export type KubernetesDataSourceFreeTrial = {
  auditLogs?: DataSourceFreeTrial;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesDataSourceFreeTrialSchema: Schema<KubernetesDataSourceFreeTrial> =
  s.object<KubernetesDataSourceFreeTrial>(
    {
      auditLogs: s.optional(s.lazy(() => dataSourceFreeTrialSchema)),
      _keysMap: {
        auditLogs: "AuditLogs",
      },
    },
    { additionalProperties: s.json() },
  );
