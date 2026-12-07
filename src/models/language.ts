import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language used for the detection logic expression. */
export const Language = {
  Sql: "SQL",
} as const;
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
