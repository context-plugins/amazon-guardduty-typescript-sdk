import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTrustedEntitySetResponse = {
  /** The ID returned by GuardDuty after creation of the trusted entity set resource. */
  trustedEntitySetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustedEntitySetResponseSchema: Schema<CreateTrustedEntitySetResponse> =
  s.object<CreateTrustedEntitySetResponse>(
    {
      trustedEntitySetId: s.string(),
      _keysMap: {
        trustedEntitySetId: "TrustedEntitySetId",
      },
    },
    { additionalProperties: s.json() },
  );
