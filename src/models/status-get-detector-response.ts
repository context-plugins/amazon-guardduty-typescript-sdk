import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The detector status. */
export const StatusGetDetectorResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusGetDetectorResponse =
  | (typeof StatusGetDetectorResponse)[keyof typeof StatusGetDetectorResponse]
  | (string & {});

export const statusGetDetectorResponseSchema: EnumSchema<StatusGetDetectorResponse> =
  s.enumOf<StatusGetDetectorResponse>(StatusGetDetectorResponse);
