import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confidenceInvestigationSummarySchema,
  type ConfidenceInvestigationSummary,
} from "./confidence-investigation-summary.js";
import {
  riskLevelInvestigationSummarySchema,
  type RiskLevelInvestigationSummary,
} from "./risk-level-investigation-summary.js";
import {
  statusInvestigationSummarySchema,
  type StatusInvestigationSummary,
} from "./status-investigation-summary.js";

export type InvestigationSummary = {
  /** The unique identifier of the investigation. */
  investigationId?: string;
  /** The current status of the investigation. */
  status?: StatusInvestigationSummary;
  /** The natural-language prompt that initiated this investigation. */
  triggerPrompt?: string;
  /** The assessed risk level of the investigated threat. */
  riskLevel?: RiskLevelInvestigationSummary;
  /** The confidence level of the investigation's assessment. */
  confidence?: ConfidenceInvestigationSummary;
  /** A short title summarizing the investigation. */
  title?: string;
  /** The Amazon Web Services account ID associated with the investigation. */
  accountId?: string;
  /** The timestamp at which the investigation started. */
  startTime?: Date;
  /** The timestamp at which the investigation completed. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationSummarySchema: Schema<InvestigationSummary> = s.object<InvestigationSummary>(
  {
    investigationId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusInvestigationSummarySchema)),
    triggerPrompt: s.optional(s.string()),
    riskLevel: s.optional(s.lazy(() => riskLevelInvestigationSummarySchema)),
    confidence: s.optional(s.lazy(() => confidenceInvestigationSummarySchema)),
    title: s.optional(s.string()),
    accountId: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      investigationId: "InvestigationId",
      status: "Status",
      triggerPrompt: "TriggerPrompt",
      riskLevel: "RiskLevel",
      confidence: "Confidence",
      title: "Title",
      accountId: "AccountId",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
