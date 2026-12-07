import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonGuardDutyDetectorApiSchema,
  type StatusAmazonGuardDutyDetectorApi,
} from "./status-amazon-guard-duty-detector-api.js";

export type CloudTrailConfigurationResult = {
  /** Describes whether CloudTrail is enabled as a data source for the detector. */
  status: StatusAmazonGuardDutyDetectorApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudTrailConfigurationResultSchema: Schema<CloudTrailConfigurationResult> =
  s.object<CloudTrailConfigurationResult>(
    {
      status: statusAmazonGuardDutyDetectorApiSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
