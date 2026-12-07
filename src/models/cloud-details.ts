import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudDetails = {
  /** The cloud provider. Currently, only AWS is supported. @default "AWS" */
  provider?: "AWS";
  /** The Amazon Web Services Region in which the investigated resource resides. */
  region: string;
  /** The Amazon Web Services account ID of the investigated resource. */
  account: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudDetailsSchema: Schema<CloudDetails> = s.object<CloudDetails>(
  {
    provider: s.defaulted(s.literal("AWS"), "AWS"),
    region: s.string(),
    account: s.string(),
    _keysMap: {
      provider: "Provider",
      region: "Region",
      account: "Account",
    },
  },
  { additionalProperties: s.json() },
);
