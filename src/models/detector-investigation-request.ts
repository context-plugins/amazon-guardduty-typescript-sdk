import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorInvestigationRequest = {
  /**
   * A natural-language description of what to investigate. For example: "Investigate finding
   * 1ab2c3d4e5f6a7b8c9d0e1f2a3b4c5d6 in account 123456789012" "Analyze findings in account with id
   * 123456789012" "Analyze findings in my organization"
   */
  triggerPrompt: string;
  /** The idempotency token for the create request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorInvestigationRequestSchema: Schema<DetectorInvestigationRequest> =
  s.object<DetectorInvestigationRequest>(
    {
      triggerPrompt: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        triggerPrompt: "TriggerPrompt",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
