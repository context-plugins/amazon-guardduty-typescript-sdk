import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSchema, type Finding } from "./finding.js";

export type GetFindingsResponse = {
  /** A list of findings. */
  findings: Finding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsResponseSchema: Schema<GetFindingsResponse> = s.object<GetFindingsResponse>(
  {
    findings: s.array(s.lazy(() => findingSchema)),
    _keysMap: {
      findings: "Findings",
    },
  },
  { additionalProperties: s.json() },
);
