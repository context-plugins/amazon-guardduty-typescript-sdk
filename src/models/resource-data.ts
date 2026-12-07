import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeySchema, type AccessKey } from "./access-key.js";
import {
  autoscalingAutoScalingGroupSchema,
  type AutoscalingAutoScalingGroup,
} from "./autoscaling-auto-scaling-group.js";
import {
  bedrockGuardrailResourceSchema,
  type BedrockGuardrailResource,
} from "./bedrock-guardrail-resource.js";
import { cloudformationStackSchema, type CloudformationStack } from "./cloudformation-stack.js";
import {
  containerFindingResourceSchema,
  type ContainerFindingResource,
} from "./container-finding-resource.js";
import { ec2ImageSchema, type Ec2Image } from "./ec2-image.js";
import { ec2InstanceSchema, type Ec2Instance } from "./ec2-instance.js";
import { ec2LaunchTemplateSchema, type Ec2LaunchTemplate } from "./ec2-launch-template.js";
import { ec2NetworkInterfaceSchema, type Ec2NetworkInterface } from "./ec2-network-interface.js";
import { ec2VpcSchema, type Ec2Vpc } from "./ec2-vpc.js";
import { ecsClusterSchema, type EcsCluster } from "./ecs-cluster.js";
import { ecsTaskSchema, type EcsTask } from "./ecs-task.js";
import { eksClusterSchema, type EksCluster } from "./eks-cluster.js";
import { iamInstanceProfileV2Schema, type IamInstanceProfileV2 } from "./iam-instance-profile-v2.js";
import { kubernetesWorkloadSchema, type KubernetesWorkload } from "./kubernetes-workload.js";
import { s3BucketSchema, type S3Bucket } from "./s3-bucket.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type ResourceData = {
  s3Bucket?: S3Bucket;
  ec2Instance?: Ec2Instance;
  accessKey?: AccessKey;
  ec2NetworkInterface?: Ec2NetworkInterface;
  s3Object?: S3Object;
  eksCluster?: EksCluster;
  kubernetesWorkload?: KubernetesWorkload;
  container?: ContainerFindingResource;
  ecsCluster?: EcsCluster;
  ecsTask?: EcsTask;
  iamInstanceProfile?: IamInstanceProfileV2;
  autoscalingAutoScalingGroup?: AutoscalingAutoScalingGroup;
  ec2LaunchTemplate?: Ec2LaunchTemplate;
  ec2Vpc?: Ec2Vpc;
  ec2Image?: Ec2Image;
  cloudformationStack?: CloudformationStack;
  bedrockGuardrail?: BedrockGuardrailResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDataSchema: Schema<ResourceData> = s.object<ResourceData>(
  {
    s3Bucket: s.optional(s.lazy(() => s3BucketSchema)),
    ec2Instance: s.optional(s.lazy(() => ec2InstanceSchema)),
    accessKey: s.optional(s.lazy(() => accessKeySchema)),
    ec2NetworkInterface: s.optional(s.lazy(() => ec2NetworkInterfaceSchema)),
    s3Object: s.optional(s.lazy(() => s3ObjectSchema)),
    eksCluster: s.optional(s.lazy(() => eksClusterSchema)),
    kubernetesWorkload: s.optional(s.lazy(() => kubernetesWorkloadSchema)),
    container: s.optional(s.lazy(() => containerFindingResourceSchema)),
    ecsCluster: s.optional(s.lazy(() => ecsClusterSchema)),
    ecsTask: s.optional(s.lazy(() => ecsTaskSchema)),
    iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileV2Schema)),
    autoscalingAutoScalingGroup: s.optional(s.lazy(() => autoscalingAutoScalingGroupSchema)),
    ec2LaunchTemplate: s.optional(s.lazy(() => ec2LaunchTemplateSchema)),
    ec2Vpc: s.optional(s.lazy(() => ec2VpcSchema)),
    ec2Image: s.optional(s.lazy(() => ec2ImageSchema)),
    cloudformationStack: s.optional(s.lazy(() => cloudformationStackSchema)),
    bedrockGuardrail: s.optional(s.lazy(() => bedrockGuardrailResourceSchema)),
    _keysMap: {
      s3Bucket: "S3Bucket",
      ec2Instance: "Ec2Instance",
      accessKey: "AccessKey",
      ec2NetworkInterface: "Ec2NetworkInterface",
      s3Object: "S3Object",
      eksCluster: "EksCluster",
      kubernetesWorkload: "KubernetesWorkload",
      container: "Container",
      ecsCluster: "EcsCluster",
      ecsTask: "EcsTask",
      iamInstanceProfile: "IamInstanceProfile",
      autoscalingAutoScalingGroup: "AutoscalingAutoScalingGroup",
      ec2LaunchTemplate: "Ec2LaunchTemplate",
      ec2Vpc: "Ec2Vpc",
      ec2Image: "Ec2Image",
      cloudformationStack: "CloudformationStack",
      bedrockGuardrail: "BedrockGuardrail",
    },
  },
  { additionalProperties: s.json() },
);
