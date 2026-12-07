import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncrementalScanDetails = {
  /**
   * Amazon Resource Name (ARN) of the baseline resource used for incremental scanning. The scan
   * will only process changes since this baseline resource was created.
   */
  baselineResourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incrementalScanDetailsSchema: Schema<IncrementalScanDetails> = s.object<IncrementalScanDetails>(
  {
    baselineResourceArn: s.string(),
    _keysMap: {
      baselineResourceArn: "BaselineResourceArn",
    },
  },
  { additionalProperties: s.json() },
);
