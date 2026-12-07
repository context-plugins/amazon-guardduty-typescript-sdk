import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanFilePath = {
  /** The file path of the infected file. */
  filePath?: string;
  /** EBS volume ARN details of the infected file. */
  volumeArn?: string;
  /** The hash value of the infected file. */
  hash?: string;
  /** File name of the infected file. */
  fileName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanFilePathSchema: Schema<ScanFilePath> = s.object<ScanFilePath>(
  {
    filePath: s.optional(s.string()),
    volumeArn: s.optional(s.string()),
    hash: s.optional(s.string()),
    fileName: s.optional(s.string()),
    _keysMap: {
      filePath: "FilePath",
      volumeArn: "VolumeArn",
      hash: "Hash",
      fileName: "FileName",
    },
  },
  { additionalProperties: s.json() },
);
