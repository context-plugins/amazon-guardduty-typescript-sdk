import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEcsClusterSchema, type StatusEcsCluster } from "./status-ecs-cluster.js";

export type EcsCluster = {
  /** The current status of the Amazon ECS cluster. */
  status?: StatusEcsCluster;
  /**
   * A list of unique identifiers for the Amazon EC2 instances that serve as container instances in
   * the Amazon ECS cluster.
   */
  ec2InstanceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsClusterSchema: Schema<EcsCluster> = s.object<EcsCluster>(
  {
    status: s.optional(s.lazy(() => statusEcsClusterSchema)),
    ec2InstanceUids: s.optional(s.array(s.string())),
    _keysMap: {
      status: "Status",
      ec2InstanceUids: "Ec2InstanceUids",
    },
  },
  { additionalProperties: s.json() },
);
