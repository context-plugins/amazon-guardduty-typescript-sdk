import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the additional configuration that will be configured for the organization. These
 * values are applicable to only Runtime Monitoring protection plan.
 */
export const NameOrganizationAdditionalConfiguration = {
  EksAddonManagement: "EKS_ADDON_MANAGEMENT",
  EcsFargateAgentManagement: "ECS_FARGATE_AGENT_MANAGEMENT",
  Ec2AgentManagement: "EC2_AGENT_MANAGEMENT",
  RdsDataRisk: "RDS_DATA_RISK",
} as const;
export type NameOrganizationAdditionalConfiguration =
  | (typeof NameOrganizationAdditionalConfiguration)[keyof typeof NameOrganizationAdditionalConfiguration]
  | (string & {});

export const nameOrganizationAdditionalConfigurationSchema: EnumSchema<NameOrganizationAdditionalConfiguration> =
  s.enumOf<NameOrganizationAdditionalConfiguration>(NameOrganizationAdditionalConfiguration);
