import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeDetectionRuleOrgConfigurationSummarySchema,
  type ModeDetectionRuleOrgConfigurationSummary,
} from "./mode-detection-rule-org-configuration-summary.js";
import {
  statusDetectionRuleOrgConfigurationSummarySchema,
  type StatusDetectionRuleOrgConfigurationSummary,
} from "./status-detection-rule-org-configuration-summary.js";

export type DetectionRuleOrgConfigurationSummary = {
  /** The unique identifier for the custom detection rule. */
  ruleId: string;
  /** The rule execution mode. */
  mode: ModeDetectionRuleOrgConfigurationSummary;
  /** The configuration status. */
  status: StatusDetectionRuleOrgConfigurationSummary;
  /** The reason for the current configuration status. */
  statusReason?: string;
  /** The timestamp when the organization configuration was created. */
  createdAt: Date;
  /** The timestamp when the organization configuration was last updated. */
  updatedAt: Date;
  /** The timestamp when the organization configuration expires. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleOrgConfigurationSummarySchema: Schema<DetectionRuleOrgConfigurationSummary> =
  s.object<DetectionRuleOrgConfigurationSummary>(
    {
      ruleId: s.string(),
      mode: modeDetectionRuleOrgConfigurationSummarySchema,
      status: statusDetectionRuleOrgConfigurationSummarySchema,
      statusReason: s.optional(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      expiresAt: s.optional(s.dateTime()),
      _keysMap: {
        ruleId: "RuleId",
        mode: "Mode",
        status: "Status",
        statusReason: "StatusReason",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        expiresAt: "ExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
