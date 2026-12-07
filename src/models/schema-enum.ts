import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schema version used by the rule definition. */
export const SchemaEnum = {
  CloudTrail: "CloudTrail",
} as const;
export type SchemaEnum = (typeof SchemaEnum)[keyof typeof SchemaEnum] | (string & {});

export const schemaEnumSchema: EnumSchema<SchemaEnum> = s.enumOf<SchemaEnum>(SchemaEnum);
