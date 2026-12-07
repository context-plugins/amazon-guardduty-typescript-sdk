import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type LambdaDetails = {
  /** Amazon Resource Name (ARN) of the Lambda function. */
  functionArn?: string;
  /** Name of the Lambda function. */
  functionName?: string;
  /** Description of the Lambda function. */
  description?: string;
  /**
   * The timestamp when the Lambda function was last modified. This field is in the UTC date string
   * format (2023-03-22T19:37:20.168Z).
   */
  lastModifiedAt?: Date;
  /** The revision ID of the Lambda function version. */
  revisionId?: string;
  /** The version of the Lambda function. */
  functionVersion?: string;
  /** The execution role of the Lambda function. */
  role?: string;
  vpcConfig?: VpcConfig;
  /** A list of tags attached to this resource, listed in the format of key:value pair. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaDetailsSchema: Schema<LambdaDetails> = s.object<LambdaDetails>(
  {
    functionArn: s.optional(s.string()),
    functionName: s.optional(s.string()),
    description: s.optional(s.string()),
    lastModifiedAt: s.optional(s.dateTime()),
    revisionId: s.optional(s.string()),
    functionVersion: s.optional(s.string()),
    role: s.optional(s.string()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      functionArn: "FunctionArn",
      functionName: "FunctionName",
      description: "Description",
      lastModifiedAt: "LastModifiedAt",
      revisionId: "RevisionId",
      functionVersion: "FunctionVersion",
      role: "Role",
      vpcConfig: "VpcConfig",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
