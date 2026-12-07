import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configuration status. Valid values: ACTIVE | PROCESSING | FAILED. */
export const Status = {
  Active: "ACTIVE",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
