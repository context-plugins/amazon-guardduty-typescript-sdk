import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the action that is to be applied to the findings that match the filter. */
export const ActionGetFilterResponse = {
  Noop: "NOOP",
  Archive: "ARCHIVE",
} as const;
export type ActionGetFilterResponse =
  | (typeof ActionGetFilterResponse)[keyof typeof ActionGetFilterResponse]
  | (string & {});

export const actionGetFilterResponseSchema: EnumSchema<ActionGetFilterResponse> =
  s.enumOf<ActionGetFilterResponse>(ActionGetFilterResponse);
