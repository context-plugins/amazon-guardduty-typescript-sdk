import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BadRequestExceptionError = {
  /** The error message. */
  message?: string;
  /** The error type. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const badRequestExceptionErrorSchema: Schema<BadRequestExceptionError> =
  s.object<BadRequestExceptionError>(
    {
      message: s.optional(s.string()),
      type: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
