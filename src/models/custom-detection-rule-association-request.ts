import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type CustomDetectionRuleAssociationRequest = {
  /** The unique identifier for the custom detection rule. */
  ruleId: string;
  /** The rule execution mode. Valid values: LIVE | DRY_RUN. */
  mode: Mode;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. Maximum 64 characters.
   */
  clientToken?: string;
  /** The tags to be added to the new custom detection rule association resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionRuleAssociationRequestSchema: Schema<CustomDetectionRuleAssociationRequest> =
  s.object<CustomDetectionRuleAssociationRequest>(
    {
      ruleId: s.string(),
      mode: modeSchema,
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        ruleId: "RuleId",
        mode: "Mode",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
