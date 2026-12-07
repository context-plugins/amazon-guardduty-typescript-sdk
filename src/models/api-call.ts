import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiCall = {
  /** The name of the API operation that was invoked. */
  operation?: string;
  /** The service that the API operation was invoked against. */
  service?: string;
  /** The error code that was returned, if the API call failed. */
  error?: string;
  /** User agent in the request to the API operation */
  userAgent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiCallSchema: Schema<ApiCall> = s.object<ApiCall>(
  {
    operation: s.optional(s.string()),
    service: s.optional(s.string()),
    error: s.optional(s.string()),
    userAgent: s.optional(s.string()),
    _keysMap: {
      operation: "Operation",
      service: "Service",
      error: "Error",
      userAgent: "UserAgent",
    },
  },
  { additionalProperties: s.json() },
);
