import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { administratorSchema, type Administrator } from "./administrator.js";

export type GetAdministratorAccountResponse = {
  administrator: Administrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdministratorAccountResponseSchema: Schema<GetAdministratorAccountResponse> =
  s.object<GetAdministratorAccountResponse>(
    {
      administrator: administratorSchema,
      _keysMap: {
        administrator: "Administrator",
      },
    },
    { additionalProperties: s.json() },
  );
