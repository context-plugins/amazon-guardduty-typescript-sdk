import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeVariantIicjseSchema, type ModeVariantIicjse } from "./mode-variant-iicjse.js";
import { statusSchema, type Status } from "./status.js";

export type DetectionRuleOrgConfiguration = {
  /** The unique identifier for the custom detection rule. */
  ruleId: string;
  /** The execution mode of the organization configuration. Valid values: LIVE | DRY_RUN. */
  mode: ModeVariantIicjse;
  /** The configuration status. Valid values: ACTIVE | PROCESSING | FAILED. */
  status: Status;
  /** The reason for the current configuration status. */
  statusReason?: string;
  /**
   * A list of member account IDs included in the organization configuration. Mutually exclusive
   * with ExcludeAccountIds.
   */
  includeAccountIds: string[];
  /**
   * A list of member account IDs excluded from the organization configuration. Mutually exclusive
   * with IncludeAccountIds.
   */
  excludeAccountIds: string[];
  /** The timestamp when the organization configuration was created. */
  createdAt: Date;
  /** The timestamp when the organization configuration was last updated. */
  updatedAt: Date;
  /** The timestamp when the organization configuration expires. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleOrgConfigurationSchema: Schema<DetectionRuleOrgConfiguration> =
  s.object<DetectionRuleOrgConfiguration>(
    {
      ruleId: s.string(),
      mode: modeVariantIicjseSchema,
      status: statusSchema,
      statusReason: s.optional(s.string()),
      includeAccountIds: s.array(s.string()),
      excludeAccountIds: s.array(s.string()),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      expiresAt: s.optional(s.dateTime()),
      _keysMap: {
        ruleId: "RuleId",
        mode: "Mode",
        status: "Status",
        statusReason: "StatusReason",
        includeAccountIds: "IncludeAccountIds",
        excludeAccountIds: "ExcludeAccountIds",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        expiresAt: "ExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
