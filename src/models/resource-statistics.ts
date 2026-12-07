import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceStatistics = {
  /** The ID of the Amazon Web Services account. */
  accountId?: string;
  /** The timestamp at which the statistics for this resource was last generated. */
  lastGeneratedAt?: Date;
  /**
   * ID associated with each resource. The following list provides the mapping of the resource type
   * and resource ID. Mapping of resource and resource ID AccessKey -
   * resource.accessKeyDetails.accessKeyId Container - resource.containerDetails.id ECSCluster -
   * resource.ecsClusterDetails.name EKSCluster - resource.eksClusterDetails.name Instance -
   * resource.instanceDetails.instanceId KubernetesCluster -
   * resource.kubernetesDetails.kubernetesWorkloadDetails.name Lambda -
   * resource.lambdaDetails.functionName RDSDBInstance -
   * resource.rdsDbInstanceDetails.dbInstanceIdentifier S3Bucket - resource.s3BucketDetail
   */
  resourceId?: string;
  /** The type of resource. */
  resourceType?: string;
  /** The total number of findings associated with this resource. */
  totalFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStatisticsSchema: Schema<ResourceStatistics> = s.object<ResourceStatistics>(
  {
    accountId: s.optional(s.string()),
    lastGeneratedAt: s.optional(s.dateTime()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    totalFindings: s.optional(s.int()),
    _keysMap: {
      accountId: "AccountId",
      lastGeneratedAt: "LastGeneratedAt",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      totalFindings: "TotalFindings",
    },
  },
  { additionalProperties: s.json() },
);
