import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Represents the field name used to sort the coverage details. Replace the enum value CLUSTER_NAME
 * with EKS_CLUSTER_NAME. CLUSTER_NAME has been deprecated.
 */
export const AttributeName = {
  AccountId: "ACCOUNT_ID",
  CoverageStatus: "COVERAGE_STATUS",
  Issue: "ISSUE",
  AddonVersion: "ADDON_VERSION",
  UpdatedAt: "UPDATED_AT",
  ClusterName: "CLUSTER_NAME",
  EksClusterName: "EKS_CLUSTER_NAME",
  EcsClusterName: "ECS_CLUSTER_NAME",
  InstanceId: "INSTANCE_ID",
} as const;
export type AttributeName = (typeof AttributeName)[keyof typeof AttributeName] | (string & {});

export const attributeNameSchema: EnumSchema<AttributeName> = s.enumOf<AttributeName>(AttributeName);
