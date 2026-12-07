import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { masterSchema, type Master } from "./master.js";

export type GetMasterAccountResponse = {
  master: Master;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMasterAccountResponseSchema: Schema<GetMasterAccountResponse> =
  s.object<GetMasterAccountResponse>(
    {
      master: masterSchema,
      _keysMap: {
        master: "Master",
      },
    },
    { additionalProperties: s.json() },
  );
