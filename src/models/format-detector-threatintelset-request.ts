import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the file that contains the ThreatIntelSet. */
export const FormatDetectorThreatintelsetRequest = {
  Txt: "TXT",
  Stix: "STIX",
  OtxCsv: "OTX_CSV",
  AlienVault: "ALIEN_VAULT",
  ProofPoint: "PROOF_POINT",
  FireEye: "FIRE_EYE",
} as const;
export type FormatDetectorThreatintelsetRequest =
  | (typeof FormatDetectorThreatintelsetRequest)[keyof typeof FormatDetectorThreatintelsetRequest]
  | (string & {});

export const formatDetectorThreatintelsetRequestSchema: EnumSchema<FormatDetectorThreatintelsetRequest> =
  s.enumOf<FormatDetectorThreatintelsetRequest>(FormatDetectorThreatintelsetRequest);
