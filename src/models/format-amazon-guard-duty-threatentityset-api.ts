import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the file that contains the threat entity set. */
export const FormatAmazonGuardDutyThreatentitysetApi = {
  Txt: "TXT",
  Stix: "STIX",
  OtxCsv: "OTX_CSV",
  AlienVault: "ALIEN_VAULT",
  ProofPoint: "PROOF_POINT",
  FireEye: "FIRE_EYE",
} as const;
export type FormatAmazonGuardDutyThreatentitysetApi =
  | (typeof FormatAmazonGuardDutyThreatentitysetApi)[keyof typeof FormatAmazonGuardDutyThreatentitysetApi]
  | (string & {});

export const formatAmazonGuardDutyThreatentitysetApiSchema: EnumSchema<FormatAmazonGuardDutyThreatentitysetApi> =
  s.enumOf<FormatAmazonGuardDutyThreatentitysetApi>(FormatAmazonGuardDutyThreatentitysetApi);
