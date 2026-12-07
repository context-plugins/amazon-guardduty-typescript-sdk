import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEksClusterSchema, type StatusEksCluster } from "./status-eks-cluster.js";

export type EksCluster = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the Amazon EKS cluster involved in the
   * finding.
   */
  arn?: string;
  /** The timestamp indicating when the Amazon EKS cluster was created, in UTC format. */
  createdAt?: Date;
  /** The current status of the Amazon EKS cluster. */
  status?: StatusEksCluster;
  /**
   * The ID of the Amazon Virtual Private Cloud (Amazon VPC) associated with the Amazon EKS cluster.
   */
  vpcId?: string;
  /**
   * A list of unique identifiers for the Amazon EC2 instances that serve as worker nodes in the
   * Amazon EKS cluster.
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eksClusterSchema: Schema<EksCluster> = s.object<EksCluster>(
  {
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusEksClusterSchema)),
    vpcId: s.optional(s.string()),
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      arn: "Arn",
      createdAt: "CreatedAt",
      status: "Status",
      vpcId: "VpcId",
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
