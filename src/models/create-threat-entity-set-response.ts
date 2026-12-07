import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThreatEntitySetResponse = {
  /** The ID returned by GuardDuty after creation of the threat entity set resource. */
  threatEntitySetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThreatEntitySetResponseSchema: Schema<CreateThreatEntitySetResponse> =
  s.object<CreateThreatEntitySetResponse>(
    {
      threatEntitySetId: s.string(),
      _keysMap: {
        threatEntitySetId: "ThreatEntitySetId",
      },
    },
    { additionalProperties: s.json() },
  );
