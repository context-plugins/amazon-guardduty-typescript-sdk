import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2ImageDetails = {
  /** The Amazon Resource Name (ARN) of the EC2 AMI. */
  imageArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ImageDetailsSchema: Schema<Ec2ImageDetails> = s.object<Ec2ImageDetails>(
  {
    imageArn: s.optional(s.string()),
    _keysMap: {
      imageArn: "ImageArn",
    },
  },
  { additionalProperties: s.json() },
);
