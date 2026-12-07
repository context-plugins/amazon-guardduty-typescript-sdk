import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThreatIntelSetResponse = {
  /** The ID of the ThreatIntelSet resource. */
  threatIntelSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThreatIntelSetResponseSchema: Schema<CreateThreatIntelSetResponse> =
  s.object<CreateThreatIntelSetResponse>(
    {
      threatIntelSetId: s.string(),
      _keysMap: {
        threatIntelSetId: "ThreatIntelSetId",
      },
    },
    { additionalProperties: s.json() },
  );
