import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamInstanceProfile = {
  /** The profile ARN of the EC2 instance. */
  arn?: string;
  /** The profile ID of the EC2 instance. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamInstanceProfileSchema: Schema<IamInstanceProfile> = s.object<IamInstanceProfile>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
