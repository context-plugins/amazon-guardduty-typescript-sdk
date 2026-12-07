import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIpSetResponse = {
  /** The ID of the IPSet resource. */
  ipSetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpSetResponseSchema: Schema<CreateIpSetResponse> = s.object<CreateIpSetResponse>(
  {
    ipSetId: s.string(),
    _keysMap: {
      ipSetId: "IpSetId",
    },
  },
  { additionalProperties: s.json() },
);
