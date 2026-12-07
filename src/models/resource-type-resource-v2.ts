import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the Amazon Web Services resource. */
export const ResourceTypeResourceV2 = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2NetworkInterface: "EC2_NETWORK_INTERFACE",
  S3Bucket: "S3_BUCKET",
  S3Object: "S3_OBJECT",
  AccessKey: "ACCESS_KEY",
  EksCluster: "EKS_CLUSTER",
  KubernetesWorkload: "KUBERNETES_WORKLOAD",
  Container: "CONTAINER",
  EcsCluster: "ECS_CLUSTER",
  EcsTask: "ECS_TASK",
  AutoscalingAutoScalingGroup: "AUTOSCALING_AUTO_SCALING_GROUP",
  IamInstanceProfile: "IAM_INSTANCE_PROFILE",
  CloudformationStack: "CLOUDFORMATION_STACK",
  Ec2LaunchTemplate: "EC2_LAUNCH_TEMPLATE",
  Ec2Vpc: "EC2_VPC",
  Ec2Image: "EC2_IMAGE",
  BedrockCustomModel: "BEDROCK_CUSTOM_MODEL",
  BedrockImportedModel: "BEDROCK_IMPORTED_MODEL",
  BedrockProvisionedModel: "BEDROCK_PROVISIONED_MODEL",
  BedrockCustomModelDeployment: "BEDROCK_CUSTOM_MODEL_DEPLOYMENT",
  BedrockInferenceProfile: "BEDROCK_INFERENCE_PROFILE",
  BedrockApplicationInferenceProfile: "BEDROCK_APPLICATION_INFERENCE_PROFILE",
  BedrockPrompt: "BEDROCK_PROMPT",
  BedrockPromptRouter: "BEDROCK_PROMPT_ROUTER",
  BedrockGuardrail: "BEDROCK_GUARDRAIL",
  SagemakerEndpoint: "SAGEMAKER_ENDPOINT",
} as const;
export type ResourceTypeResourceV2 =
  | (typeof ResourceTypeResourceV2)[keyof typeof ResourceTypeResourceV2]
  | (string & {});

export const resourceTypeResourceV2Schema: EnumSchema<ResourceTypeResourceV2> =
  s.enumOf<ResourceTypeResourceV2>(ResourceTypeResourceV2);
