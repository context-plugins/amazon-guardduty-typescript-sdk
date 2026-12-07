import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The condition to apply to the filter. For example, EQUALS or CONTAINS. */
export const Condition = {
  Equals: "EQUALS",
  Contains: "CONTAINS",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
