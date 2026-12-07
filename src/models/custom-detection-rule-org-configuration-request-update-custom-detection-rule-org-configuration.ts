import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeVariantIicjseSchema, type ModeVariantIicjse } from "./mode-variant-iicjse.js";

export type CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfigurationSchema: Schema<CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration> =
  s.object<CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration>(
    {
      mode: modeVariantIicjseSchema,
      includeAccountIds: s.optional(s.array(s.string())),
      excludeAccountIds: s.optional(s.array(s.string())),
      _keysMap: {
        mode: "Mode",
        includeAccountIds: "IncludeAccountIds",
        excludeAccountIds: "ExcludeAccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
