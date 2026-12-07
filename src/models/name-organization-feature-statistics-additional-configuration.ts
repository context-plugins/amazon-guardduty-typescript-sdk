import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Name of the additional configuration within a feature. */
export const NameOrganizationFeatureStatisticsAdditionalConfiguration = {
  EksAddonManagement: "EKS_ADDON_MANAGEMENT",
  EcsFargateAgentManagement: "ECS_FARGATE_AGENT_MANAGEMENT",
  Ec2AgentManagement: "EC2_AGENT_MANAGEMENT",
  RdsDataRisk: "RDS_DATA_RISK",
} as const;
export type NameOrganizationFeatureStatisticsAdditionalConfiguration =
  | (typeof NameOrganizationFeatureStatisticsAdditionalConfiguration)[keyof typeof NameOrganizationFeatureStatisticsAdditionalConfiguration]
  | (string & {});

export const nameOrganizationFeatureStatisticsAdditionalConfigurationSchema: EnumSchema<NameOrganizationFeatureStatisticsAdditionalConfiguration> =
  s.enumOf<NameOrganizationFeatureStatisticsAdditionalConfiguration>(
    NameOrganizationFeatureStatisticsAdditionalConfiguration,
  );
