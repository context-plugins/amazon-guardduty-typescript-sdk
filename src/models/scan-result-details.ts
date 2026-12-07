import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanResultSchema, type ScanResult } from "./scan-result.js";

export type ScanResultDetails = {
  /** An enum value representing possible scan results. */
  scanResult?: ScanResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanResultDetailsSchema: Schema<ScanResultDetails> = s.object<ScanResultDetails>(
  {
    scanResult: s.optional(s.lazy(() => scanResultSchema)),
    _keysMap: {
      scanResult: "ScanResult",
    },
  },
  { additionalProperties: s.json() },
);
