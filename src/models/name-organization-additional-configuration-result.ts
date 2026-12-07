import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the additional configuration that is configured for the member accounts within the
 * organization. These values are applicable to only Runtime Monitoring protection plan.
 */
export const NameOrganizationAdditionalConfigurationResult = {
  EksAddonManagement: "EKS_ADDON_MANAGEMENT",
  EcsFargateAgentManagement: "ECS_FARGATE_AGENT_MANAGEMENT",
  Ec2AgentManagement: "EC2_AGENT_MANAGEMENT",
  RdsDataRisk: "RDS_DATA_RISK",
} as const;
export type NameOrganizationAdditionalConfigurationResult =
  | (typeof NameOrganizationAdditionalConfigurationResult)[keyof typeof NameOrganizationAdditionalConfigurationResult]
  | (string & {});

export const nameOrganizationAdditionalConfigurationResultSchema: EnumSchema<NameOrganizationAdditionalConfigurationResult> =
  s.enumOf<NameOrganizationAdditionalConfigurationResult>(NameOrganizationAdditionalConfigurationResult);
