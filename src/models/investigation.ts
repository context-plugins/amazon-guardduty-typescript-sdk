import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudDetailsSchema, type CloudDetails } from "./cloud-details.js";
import {
  confidenceAmazonGuardDutyInvestigationApiSchema,
  type ConfidenceAmazonGuardDutyInvestigationApi,
} from "./confidence-amazon-guard-duty-investigation-api.js";
import { investigationMetadataSchema, type InvestigationMetadata } from "./investigation-metadata.js";
import { riskLevelSchema, type RiskLevel } from "./risk-level.js";
import {
  statusAmazonGuardDutyInvestigationApiSchema,
  type StatusAmazonGuardDutyInvestigationApi,
} from "./status-amazon-guard-duty-investigation-api.js";

export type Investigation = {
  /** The unique identifier of the investigation. */
  investigationId: string;
  /**
   * The current status of the investigation. Possible values are RUNNING, COMPLETED, and FAILED.
   */
  status: StatusAmazonGuardDutyInvestigationApi;
  /** The natural-language prompt that initiated this investigation. */
  triggerPrompt: string;
  /** The account that initiated the investigation. */
  triggeredBy: string;
  metadata?: InvestigationMetadata;
  cloud?: CloudDetails;
  /**
   * The assessed risk level of the investigated threat. Possible values are Info, Low, Medium,
   * High, and Critical.
   */
  riskLevel?: RiskLevel;
  /** A human-readable description of the assessed risk. */
  risk?: string;
  /**
   * The confidence level of the investigation's assessment. Possible values are Unknown, Low,
   * Medium, and High.
   */
  confidence?: ConfidenceAmazonGuardDutyInvestigationApi;
  /**
   * A structured summary of the investigation findings, including affected resources, threat
   * assessment, and recommended remediation steps.
   */
  summary?: string;
  /** The timestamp at which the investigation started. */
  startTime?: Date;
  /** The timestamp at which the investigation completed. */
  endTime?: Date;
  /** Details about the error if the investigation status is FAILED. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationSchema: Schema<Investigation> = s.object<Investigation>(
  {
    investigationId: s.string(),
    status: statusAmazonGuardDutyInvestigationApiSchema,
    triggerPrompt: s.string(),
    triggeredBy: s.string(),
    metadata: s.optional(s.lazy(() => investigationMetadataSchema)),
    cloud: s.optional(s.lazy(() => cloudDetailsSchema)),
    riskLevel: s.optional(s.lazy(() => riskLevelSchema)),
    risk: s.optional(s.string()),
    confidence: s.optional(s.lazy(() => confidenceAmazonGuardDutyInvestigationApiSchema)),
    summary: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    error: s.optional(s.string()),
    _keysMap: {
      investigationId: "InvestigationId",
      status: "Status",
      triggerPrompt: "TriggerPrompt",
      triggeredBy: "TriggeredBy",
      metadata: "Metadata",
      cloud: "Cloud",
      riskLevel: "RiskLevel",
      risk: "Risk",
      confidence: "Confidence",
      summary: "Summary",
      startTime: "StartTime",
      endTime: "EndTime",
      error: "Error",
    },
  },
  { additionalProperties: s.json() },
);
