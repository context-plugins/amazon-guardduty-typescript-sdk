import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeVariantIicjseSchema, type ModeVariantIicjse } from "./mode-variant-iicjse.js";

export type CustomDetectionRuleOrgConfigurationRequest = {
  /** The unique identifier for the custom detection rule. */
  ruleId: string;
  /** The execution mode of the organization configuration. Valid values: LIVE | DRY_RUN. */
  mode: ModeVariantIicjse;
  /**
   * The account IDs to include in the organization configuration. Mutually exclusive with
   * ExcludeAccountIds.
   */
  includeAccountIds?: string[];
  /**
   * The account IDs to exclude from the organization configuration. Mutually exclusive with
   * IncludeAccountIds.
   */
  excludeAccountIds?: string[];
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionRuleOrgConfigurationRequestSchema: Schema<CustomDetectionRuleOrgConfigurationRequest> =
  s.object<CustomDetectionRuleOrgConfigurationRequest>(
    {
      ruleId: s.string(),
      mode: modeVariantIicjseSchema,
      includeAccountIds: s.optional(s.array(s.string())),
      excludeAccountIds: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      _keysMap: {
        ruleId: "RuleId",
        mode: "Mode",
        includeAccountIds: "IncludeAccountIds",
        excludeAccountIds: "ExcludeAccountIds",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
