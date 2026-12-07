import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationDetailSchema, type AssociationDetail } from "./association-detail.js";

export type GetCustomDetectionRuleAssociationResponse = {
  ruleAssociation: AssociationDetail;
  /** The tags associated with the custom detection rule association resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomDetectionRuleAssociationResponseSchema: Schema<GetCustomDetectionRuleAssociationResponse> =
  s.object<GetCustomDetectionRuleAssociationResponse>(
    {
      ruleAssociation: associationDetailSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        ruleAssociation: "RuleAssociation",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
