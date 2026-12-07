import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateInvestigationResponse = {
  /** The unique identifier of the newly created investigation. */
  investigationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInvestigationResponseSchema: Schema<CreateInvestigationResponse> =
  s.object<CreateInvestigationResponse>(
    {
      investigationId: s.string(),
      _keysMap: {
        investigationId: "InvestigationId",
      },
    },
    { additionalProperties: s.json() },
  );
