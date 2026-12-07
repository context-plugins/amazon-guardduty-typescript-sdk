import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the name of the additional configuration that is set for the member account. */
export const NameMemberAdditionalConfigurationResult = {
  EksAddonManagement: "EKS_ADDON_MANAGEMENT",
  EcsFargateAgentManagement: "ECS_FARGATE_AGENT_MANAGEMENT",
  Ec2AgentManagement: "EC2_AGENT_MANAGEMENT",
  RdsDataRisk: "RDS_DATA_RISK",
} as const;
export type NameMemberAdditionalConfigurationResult =
  | (typeof NameMemberAdditionalConfigurationResult)[keyof typeof NameMemberAdditionalConfigurationResult]
  | (string & {});

export const nameMemberAdditionalConfigurationResultSchema: EnumSchema<NameMemberAdditionalConfigurationResult> =
  s.enumOf<NameMemberAdditionalConfigurationResult>(NameMemberAdditionalConfigurationResult);
