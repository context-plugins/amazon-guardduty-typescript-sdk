import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";
import { serviceSchema, type Service } from "./service.js";

export type Finding = {
  /** The ID of the account in which the finding was generated. */
  accountId: string;
  /** The ARN of the finding. */
  arn: string;
  /** The confidence score for the finding. */
  confidence?: number;
  /** The time and date when the finding was created. */
  createdAt: string;
  /** The description of the finding. */
  description?: string;
  /** The ID of the finding. */
  id: string;
  /** The partition associated with the finding. */
  partition?: string;
  /**
   * The Region where the finding was generated. For findings generated from Global Service Events,
   * the Region value in the finding might differ from the Region where GuardDuty identifies the
   * potential threat. For more information, see How GuardDuty handles Amazon Web Services
   * CloudTrail global events in the Amazon GuardDuty User Guide.
   */
  region: string;
  resource: Resource;
  /** The version of the schema used for the finding. */
  schemaVersion: string;
  service?: Service;
  /** The severity of the finding. */
  severity: number;
  /** The title of the finding. */
  title?: string;
  /** The type of finding. */
  type: string;
  /** The time and date when the finding was last updated. */
  updatedAt: string;
  /** Amazon Resource Name (ARN) associated with the attack sequence finding. */
  associatedAttackSequenceArn?: string;
  /** The name of the custom detection rule that generated this finding. */
  customDetectionRuleName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    accountId: s.string(),
    arn: s.string(),
    confidence: s.optional(s.float64()),
    createdAt: s.string(),
    description: s.optional(s.string()),
    id: s.string(),
    partition: s.optional(s.string()),
    region: s.string(),
    resource: resourceSchema,
    schemaVersion: s.string(),
    service: s.optional(s.lazy(() => serviceSchema)),
    severity: s.float64(),
    title: s.optional(s.string()),
    type: s.string(),
    updatedAt: s.string(),
    associatedAttackSequenceArn: s.optional(s.string()),
    customDetectionRuleName: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      arn: "Arn",
      confidence: "Confidence",
      createdAt: "CreatedAt",
      description: "Description",
      id: "Id",
      partition: "Partition",
      region: "Region",
      resource: "Resource",
      schemaVersion: "SchemaVersion",
      service: "Service",
      severity: "Severity",
      title: "Title",
      type: "Type",
      updatedAt: "UpdatedAt",
      associatedAttackSequenceArn: "AssociatedAttackSequenceArn",
      customDetectionRuleName: "CustomDetectionRuleName",
    },
  },
  { additionalProperties: s.json() },
);
