import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The rule execution mode. Valid values: LIVE | DRY_RUN. */
export const Mode = {
  Live: "LIVE",
  DryRun: "DRY_RUN",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
