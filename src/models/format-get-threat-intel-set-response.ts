import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the threatIntelSet. */
export const FormatGetThreatIntelSetResponse = {
  Txt: "TXT",
  Stix: "STIX",
  OtxCsv: "OTX_CSV",
  AlienVault: "ALIEN_VAULT",
  ProofPoint: "PROOF_POINT",
  FireEye: "FIRE_EYE",
} as const;
export type FormatGetThreatIntelSetResponse =
  | (typeof FormatGetThreatIntelSetResponse)[keyof typeof FormatGetThreatIntelSetResponse]
  | (string & {});

export const formatGetThreatIntelSetResponseSchema: EnumSchema<FormatGetThreatIntelSetResponse> =
  s.enumOf<FormatGetThreatIntelSetResponse>(FormatGetThreatIntelSetResponse);
