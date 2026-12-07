import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeyDetailsSchema, type AccessKeyDetails } from "./access-key-details.js";
import { bedrockGuardrailDetailsSchema, type BedrockGuardrailDetails } from "./bedrock-guardrail-details.js";
import { containerSchema, type Container } from "./container.js";
import { ebsSnapshotDetailsSchema, type EbsSnapshotDetails } from "./ebs-snapshot-details.js";
import { ebsVolumeDetailsSchema, type EbsVolumeDetails } from "./ebs-volume-details.js";
import { ec2ImageDetailsSchema, type Ec2ImageDetails } from "./ec2-image-details.js";
import { ecsClusterDetailsSchema, type EcsClusterDetails } from "./ecs-cluster-details.js";
import { eksClusterDetailsSchema, type EksClusterDetails } from "./eks-cluster-details.js";
import { instanceDetailsSchema, type InstanceDetails } from "./instance-details.js";
import { kubernetesDetailsSchema, type KubernetesDetails } from "./kubernetes-details.js";
import { lambdaDetailsSchema, type LambdaDetails } from "./lambda-details.js";
import { modelDetailSchema, type ModelDetail } from "./model-detail.js";
import { rdsDbInstanceDetailsSchema, type RdsDbInstanceDetails } from "./rds-db-instance-details.js";
import { rdsDbUserDetailsSchema, type RdsDbUserDetails } from "./rds-db-user-details.js";
import { rdsLimitlessDbDetailsSchema, type RdsLimitlessDbDetails } from "./rds-limitless-db-details.js";
import { recoveryPointDetailsSchema, type RecoveryPointDetails } from "./recovery-point-details.js";
import { s3BucketDetailSchema, type S3BucketDetail } from "./s3-bucket-detail.js";

export type Resource = {
  accessKeyDetails?: AccessKeyDetails;
  /** Contains information on the S3 bucket. */
  s3BucketDetails?: S3BucketDetail[];
  instanceDetails?: InstanceDetails;
  eksClusterDetails?: EksClusterDetails;
  kubernetesDetails?: KubernetesDetails;
  /** The type of Amazon Web Services resource. */
  resourceType?: string;
  ebsVolumeDetails?: EbsVolumeDetails;
  ecsClusterDetails?: EcsClusterDetails;
  containerDetails?: Container;
  lambdaDetails?: LambdaDetails;
  rdsDbInstanceDetails?: RdsDbInstanceDetails;
  rdsLimitlessDbDetails?: RdsLimitlessDbDetails;
  rdsDbUserDetails?: RdsDbUserDetails;
  ebsSnapshotDetails?: EbsSnapshotDetails;
  ec2ImageDetails?: Ec2ImageDetails;
  recoveryPointDetails?: RecoveryPointDetails;
  bedrockGuardrailDetails?: BedrockGuardrailDetails;
  /** Contains information about the AI models involved in a finding. */
  modelDetails?: ModelDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    accessKeyDetails: s.optional(s.lazy(() => accessKeyDetailsSchema)),
    s3BucketDetails: s.optional(s.array(s.lazy(() => s3BucketDetailSchema))),
    instanceDetails: s.optional(s.lazy(() => instanceDetailsSchema)),
    eksClusterDetails: s.optional(s.lazy(() => eksClusterDetailsSchema)),
    kubernetesDetails: s.optional(s.lazy(() => kubernetesDetailsSchema)),
    resourceType: s.optional(s.string()),
    ebsVolumeDetails: s.optional(s.lazy(() => ebsVolumeDetailsSchema)),
    ecsClusterDetails: s.optional(s.lazy(() => ecsClusterDetailsSchema)),
    containerDetails: s.optional(s.lazy(() => containerSchema)),
    lambdaDetails: s.optional(s.lazy(() => lambdaDetailsSchema)),
    rdsDbInstanceDetails: s.optional(s.lazy(() => rdsDbInstanceDetailsSchema)),
    rdsLimitlessDbDetails: s.optional(s.lazy(() => rdsLimitlessDbDetailsSchema)),
    rdsDbUserDetails: s.optional(s.lazy(() => rdsDbUserDetailsSchema)),
    ebsSnapshotDetails: s.optional(s.lazy(() => ebsSnapshotDetailsSchema)),
    ec2ImageDetails: s.optional(s.lazy(() => ec2ImageDetailsSchema)),
    recoveryPointDetails: s.optional(s.lazy(() => recoveryPointDetailsSchema)),
    bedrockGuardrailDetails: s.optional(s.lazy(() => bedrockGuardrailDetailsSchema)),
    modelDetails: s.optional(s.array(s.lazy(() => modelDetailSchema))),
    _keysMap: {
      accessKeyDetails: "AccessKeyDetails",
      s3BucketDetails: "S3BucketDetails",
      instanceDetails: "InstanceDetails",
      eksClusterDetails: "EksClusterDetails",
      kubernetesDetails: "KubernetesDetails",
      resourceType: "ResourceType",
      ebsVolumeDetails: "EbsVolumeDetails",
      ecsClusterDetails: "EcsClusterDetails",
      containerDetails: "ContainerDetails",
      lambdaDetails: "LambdaDetails",
      rdsDbInstanceDetails: "RdsDbInstanceDetails",
      rdsLimitlessDbDetails: "RdsLimitlessDbDetails",
      rdsDbUserDetails: "RdsDbUserDetails",
      ebsSnapshotDetails: "EbsSnapshotDetails",
      ec2ImageDetails: "Ec2ImageDetails",
      recoveryPointDetails: "RecoveryPointDetails",
      bedrockGuardrailDetails: "BedrockGuardrailDetails",
      modelDetails: "ModelDetails",
    },
  },
  { additionalProperties: s.json() },
);
