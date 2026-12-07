import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  malwareProtectionConfigurationResultSchema,
  type MalwareProtectionConfigurationResult,
} from "./malware-protection-configuration-result.js";

export type UnprocessedDataSourcesResult = {
  malwareProtection?: MalwareProtectionConfigurationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedDataSourcesResultSchema: Schema<UnprocessedDataSourcesResult> =
  s.object<UnprocessedDataSourcesResult>(
    {
      malwareProtection: s.optional(s.lazy(() => malwareProtectionConfigurationResultSchema)),
      _keysMap: {
        malwareProtection: "MalwareProtection",
      },
    },
    { additionalProperties: s.json() },
  );
