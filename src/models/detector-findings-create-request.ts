import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorFindingsCreateRequest = {
  /** The types of sample findings to generate. */
  findingTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFindingsCreateRequestSchema: Schema<DetectorFindingsCreateRequest> =
  s.object<DetectorFindingsCreateRequest>(
    {
      findingTypes: s.optional(s.array(s.string())),
      _keysMap: {
        findingTypes: "FindingTypes",
      },
    },
    { additionalProperties: s.json() },
  );
