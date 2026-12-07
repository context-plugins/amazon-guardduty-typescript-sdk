import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type CustomDetectionRuleRuleAssociationRequest = {
  /** The rule execution mode. Valid values: LIVE | DRY_RUN. */
  mode: Mode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionRuleRuleAssociationRequestSchema: Schema<CustomDetectionRuleRuleAssociationRequest> =
  s.object<CustomDetectionRuleRuleAssociationRequest>(
    {
      mode: modeSchema,
      _keysMap: {
        mode: "Mode",
      },
    },
    { additionalProperties: s.json() },
  );
