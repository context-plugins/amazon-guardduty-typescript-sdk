import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investigationSchema, type Investigation } from "./investigation.js";

export type GetInvestigationResponse = {
  investigation: Investigation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvestigationResponseSchema: Schema<GetInvestigationResponse> =
  s.object<GetInvestigationResponse>(
    {
      investigation: investigationSchema,
      _keysMap: {
        investigation: "Investigation",
      },
    },
    { additionalProperties: s.json() },
  );
