import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  threatIntelligenceDetailSchema,
  type ThreatIntelligenceDetail,
} from "./threat-intelligence-detail.js";

export type Evidence = {
  /** A list of threat intelligence details related to the evidence. */
  threatIntelligenceDetails?: ThreatIntelligenceDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evidenceSchema: Schema<Evidence> = s.object<Evidence>(
  {
    threatIntelligenceDetails: s.optional(s.array(s.lazy(() => threatIntelligenceDetailSchema))),
    _keysMap: {
      threatIntelligenceDetails: "ThreatIntelligenceDetails",
    },
  },
  { additionalProperties: s.json() },
);
