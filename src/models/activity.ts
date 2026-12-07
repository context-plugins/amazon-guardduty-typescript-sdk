import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiCallSchema, type ApiCall } from "./api-call.js";

export type Activity = {
  /** The type of the observed activity. @default "API_CALL" */
  type?: "API_CALL";
  api?: ApiCall;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activitySchema: Schema<Activity> = s.object<Activity>(
  {
    type: s.defaulted(s.literal("API_CALL"), "API_CALL"),
    api: s.optional(s.lazy(() => apiCallSchema)),
    _keysMap: {
      type: "Type",
      api: "Api",
    },
  },
  { additionalProperties: s.json() },
);
