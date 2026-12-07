import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationDetailSchema, type AssociationDetail } from "./association-detail.js";

export type CreateCustomDetectionRuleAssociationResponse = {
  ruleAssociation: AssociationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomDetectionRuleAssociationResponseSchema: Schema<CreateCustomDetectionRuleAssociationResponse> =
  s.object<CreateCustomDetectionRuleAssociationResponse>(
    {
      ruleAssociation: associationDetailSchema,
      _keysMap: {
        ruleAssociation: "RuleAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
