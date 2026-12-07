import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThreatIntelligenceDetail = {
  /** The name of the threat intelligence list that triggered the finding. */
  threatListName?: string;
  /** A list of names of the threats in the threat intelligence list that triggered the finding. */
  threatNames?: string[];
  /** SHA256 of the file that generated the finding. */
  threatFileSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const threatIntelligenceDetailSchema: Schema<ThreatIntelligenceDetail> =
  s.object<ThreatIntelligenceDetail>(
    {
      threatListName: s.optional(s.string()),
      threatNames: s.optional(s.array(s.string())),
      threatFileSha256: s.optional(s.string()),
      _keysMap: {
        threatListName: "ThreatListName",
        threatNames: "ThreatNames",
        threatFileSha256: "ThreatFileSha256",
      },
    },
    { additionalProperties: s.json() },
  );
