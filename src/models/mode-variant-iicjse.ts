import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution mode of the organization configuration. Valid values: LIVE | DRY_RUN. */
export const ModeVariantIicjse = {
  Live: "LIVE",
  DryRun: "DRY_RUN",
} as const;
export type ModeVariantIicjse = (typeof ModeVariantIicjse)[keyof typeof ModeVariantIicjse] | (string & {});

export const modeVariantIicjseSchema: EnumSchema<ModeVariantIicjse> =
  s.enumOf<ModeVariantIicjse>(ModeVariantIicjse);
