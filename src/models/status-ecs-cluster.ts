import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the Amazon ECS cluster. */
export const StatusEcsCluster = {
  Active: "ACTIVE",
  Provisioning: "PROVISIONING",
  Deprovisioning: "DEPROVISIONING",
  Failed: "FAILED",
  Inactive: "INACTIVE",
} as const;
export type StatusEcsCluster = (typeof StatusEcsCluster)[keyof typeof StatusEcsCluster] | (string & {});

export const statusEcsClusterSchema: EnumSchema<StatusEcsCluster> =
  s.enumOf<StatusEcsCluster>(StatusEcsCluster);
