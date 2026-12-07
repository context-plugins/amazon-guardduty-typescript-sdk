import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorFindingsArchiveRequest = {
  /** The IDs of the findings that you want to archive. */
  findingIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsArchiveRequestSchema: Schema<DetectorFindingsArchiveRequest> =
  s.object<DetectorFindingsArchiveRequest>(
    {
      findingIds: s.array(s.string()),
      _keysMap: {
        findingIds: "FindingIds",
      },
    },
    { additionalProperties: s.json() },
  );
