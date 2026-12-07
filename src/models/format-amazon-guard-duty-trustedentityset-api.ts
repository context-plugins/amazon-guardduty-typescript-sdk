import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the file that contains the trusted entity set. */
export const FormatAmazonGuardDutyTrustedentitysetApi = {
  Txt: "TXT",
  Stix: "STIX",
  OtxCsv: "OTX_CSV",
  AlienVault: "ALIEN_VAULT",
  ProofPoint: "PROOF_POINT",
  FireEye: "FIRE_EYE",
} as const;
export type FormatAmazonGuardDutyTrustedentitysetApi =
  | (typeof FormatAmazonGuardDutyTrustedentitysetApi)[keyof typeof FormatAmazonGuardDutyTrustedentitysetApi]
  | (string & {});

export const formatAmazonGuardDutyTrustedentitysetApiSchema: EnumSchema<FormatAmazonGuardDutyTrustedentitysetApi> =
  s.enumOf<FormatAmazonGuardDutyTrustedentitysetApi>(FormatAmazonGuardDutyTrustedentitysetApi);
