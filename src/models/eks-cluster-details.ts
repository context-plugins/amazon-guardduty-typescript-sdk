import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type EksClusterDetails = {
  /** EKS cluster name. */
  name?: string;
  /** EKS cluster ARN. */
  arn?: string;
  /** The VPC ID to which the EKS cluster is attached. */
  vpcId?: string;
  /** The EKS cluster status. */
  status?: string;
  /** The EKS cluster tags. */
  tags?: Tag[];
  /** The timestamp when the EKS cluster was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eksClusterDetailsSchema: Schema<EksClusterDetails> = s.object<EksClusterDetails>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    status: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    createdAt: s.optional(s.dateTime()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      vpcId: "VpcId",
      status: "Status",
      tags: "Tags",
      createdAt: "CreatedAt",
    },
  },
  { additionalProperties: s.json() },
);
