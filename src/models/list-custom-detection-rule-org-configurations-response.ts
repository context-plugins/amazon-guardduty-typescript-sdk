import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectionRuleOrgConfigurationSummarySchema,
  type DetectionRuleOrgConfigurationSummary,
} from "./detection-rule-org-configuration-summary.js";

export type ListCustomDetectionRuleOrgConfigurationsResponse = {
  /** A list of organization configurations for custom detection rules. */
  configurations: DetectionRuleOrgConfigurationSummary[];
  /**
   * A pagination token to retrieve the next page of results. If this field is empty, there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomDetectionRuleOrgConfigurationsResponseSchema: Schema<ListCustomDetectionRuleOrgConfigurationsResponse> =
  s.object<ListCustomDetectionRuleOrgConfigurationsResponse>(
    {
      configurations: s.array(s.lazy(() => detectionRuleOrgConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurations: "Configurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
