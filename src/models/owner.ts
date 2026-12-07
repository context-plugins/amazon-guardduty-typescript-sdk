import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Owner = {
  /**
   * The canonical user ID of the bucket owner. For information about locating your canonical user
   * ID see Finding Your Account Canonical User ID.
   */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerSchema: Schema<Owner> = s.object<Owner>(
  {
    id: s.optional(s.string()),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
