import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanFilePathSchema, type ScanFilePath } from "./scan-file-path.js";

export type ScanThreatName = {
  /** The name of the identified threat. */
  name?: string;
  /** Severity of threat identified as part of the malware scan. */
  severity?: string;
  /** Total number of files infected with given threat. */
  itemCount?: number;
  /** List of infected files in EBS volume with details. */
  filePaths?: ScanFilePath[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanThreatNameSchema: Schema<ScanThreatName> = s.object<ScanThreatName>(
  {
    name: s.optional(s.string()),
    severity: s.optional(s.string()),
    itemCount: s.optional(s.int()),
    filePaths: s.optional(s.array(s.lazy(() => scanFilePathSchema))),
    _keysMap: {
      name: "Name",
      severity: "Severity",
      itemCount: "ItemCount",
      filePaths: "FilePaths",
    },
  },
  { additionalProperties: s.json() },
);
