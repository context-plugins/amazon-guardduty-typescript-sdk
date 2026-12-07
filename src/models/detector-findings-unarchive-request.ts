import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorFindingsUnarchiveRequest = {
  /** The IDs of the findings to unarchive. */
  findingIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsUnarchiveRequestSchema: Schema<DetectorFindingsUnarchiveRequest> =
  s.object<DetectorFindingsUnarchiveRequest>(
    {
      findingIds: s.array(s.string()),
      _keysMap: {
        findingIds: "FindingIds",
      },
    },
    { additionalProperties: s.json() },
  );
