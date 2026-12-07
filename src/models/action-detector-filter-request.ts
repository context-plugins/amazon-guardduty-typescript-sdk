import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action that is to be applied to the findings that match the filter. Default: NOOP
 */
export const ActionDetectorFilterRequest = {
  Noop: "NOOP",
  Archive: "ARCHIVE",
} as const;
export type ActionDetectorFilterRequest =
  | (typeof ActionDetectorFilterRequest)[keyof typeof ActionDetectorFilterRequest]
  | (string & {});

export const actionDetectorFilterRequestSchema: EnumSchema<ActionDetectorFilterRequest> =
  s.enumOf<ActionDetectorFilterRequest>(ActionDetectorFilterRequest);
