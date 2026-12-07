import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enum value representing possible filter fields. Replace the enum value CLUSTER_NAME with
 * EKS_CLUSTER_NAME. CLUSTER_NAME has been deprecated.
 */
export const CriterionKey = {
  AccountId: "ACCOUNT_ID",
  ResourceType: "RESOURCE_TYPE",
  CoverageStatus: "COVERAGE_STATUS",
  AddonVersion: "ADDON_VERSION",
  ClusterName: "CLUSTER_NAME",
  EcsClusterName: "ECS_CLUSTER_NAME",
  ManagementType: "MANAGEMENT_TYPE",
  EksClusterName: "EKS_CLUSTER_NAME",
  AgentVersion: "AGENT_VERSION",
  InstanceId: "INSTANCE_ID",
  ClusterArn: "CLUSTER_ARN",
} as const;
export type CriterionKey = (typeof CriterionKey)[keyof typeof CriterionKey] | (string & {});

export const criterionKeySchema: EnumSchema<CriterionKey> = s.enumOf<CriterionKey>(CriterionKey);
