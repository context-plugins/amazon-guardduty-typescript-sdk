import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanConfigurationContinuousScanDetails = {
  /** The timestamp representing the start of the time range that was scanned. */
  startTime?: Date;
  /** The timestamp representing the end of the time range that was scanned. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanConfigurationContinuousScanDetailsSchema: Schema<ScanConfigurationContinuousScanDetails> =
  s.object<ScanConfigurationContinuousScanDetails>(
    {
      startTime: s.optional(s.dateTime()),
      endTime: s.dateTime(),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
