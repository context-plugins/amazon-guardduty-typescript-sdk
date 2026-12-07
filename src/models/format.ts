import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the file that contains the IPSet. */
export const Format = {
  Txt: "TXT",
  Stix: "STIX",
  OtxCsv: "OTX_CSV",
  AlienVault: "ALIEN_VAULT",
  ProofPoint: "PROOF_POINT",
  FireEye: "FIRE_EYE",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
