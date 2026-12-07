import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enum value representing possible scan results. */
export const ScanResult = {
  Clean: "CLEAN",
  Infected: "INFECTED",
} as const;
export type ScanResult = (typeof ScanResult)[keyof typeof ScanResult] | (string & {});

export const scanResultSchema: EnumSchema<ScanResult> = s.enumOf<ScanResult>(ScanResult);
