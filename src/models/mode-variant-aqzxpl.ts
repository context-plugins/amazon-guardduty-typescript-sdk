import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModeVariantAqzxpl = {
  Live: "LIVE",
  DryRun: "DRY_RUN",
} as const;
export type ModeVariantAqzxpl = (typeof ModeVariantAqzxpl)[keyof typeof ModeVariantAqzxpl] | (string & {});

export const modeVariantAqzxplSchema: EnumSchema<ModeVariantAqzxpl> =
  s.enumOf<ModeVariantAqzxpl>(ModeVariantAqzxpl);
