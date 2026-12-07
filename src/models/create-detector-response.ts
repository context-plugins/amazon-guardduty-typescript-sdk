import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unprocessedDataSourcesResultSchema,
  type UnprocessedDataSourcesResult,
} from "./unprocessed-data-sources-result.js";

export type CreateDetectorResponse = {
  /** The unique ID of the created detector. */
  detectorId?: string;
  unprocessedDataSources?: UnprocessedDataSourcesResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDetectorResponseSchema: Schema<CreateDetectorResponse> = s.object<CreateDetectorResponse>(
  {
    detectorId: s.optional(s.string()),
    unprocessedDataSources: s.optional(s.lazy(() => unprocessedDataSourcesResultSchema)),
    _keysMap: {
      detectorId: "DetectorId",
      unprocessedDataSources: "UnprocessedDataSources",
    },
  },
  { additionalProperties: s.json() },
);
