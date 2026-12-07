import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type AssociationSummary = {
  /** The unique identifier for the association. */
  associationId: string;
  /** The Amazon Resource Name (ARN) of the association. */
  arn: string;
  /** The unique identifier for the custom detection rule. */
  ruleId: string;
  /** The rule execution mode. Valid values: LIVE | DRY_RUN. */
  mode: Mode;
  /** The timestamp when the association was created. */
  createdAt: Date;
  /** The timestamp when the association was last updated. */
  updatedAt: Date;
  /** The timestamp when the association expires. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associationSummarySchema: Schema<AssociationSummary> = s.object<AssociationSummary>(
  {
    associationId: s.string(),
    arn: s.string(),
    ruleId: s.string(),
    mode: modeSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    expiresAt: s.optional(s.dateTime()),
    _keysMap: {
      associationId: "AssociationId",
      arn: "Arn",
      ruleId: "RuleId",
      mode: "Mode",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      expiresAt: "ExpiresAt",
    },
  },
  { additionalProperties: s.json() },
);
