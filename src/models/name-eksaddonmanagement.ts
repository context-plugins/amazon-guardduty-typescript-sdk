import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Name of the additional configuration. */
export const NameEksaddonmanagement = {
  EksAddonManagement: "EKS_ADDON_MANAGEMENT",
  EcsFargateAgentManagement: "ECS_FARGATE_AGENT_MANAGEMENT",
  Ec2AgentManagement: "EC2_AGENT_MANAGEMENT",
  RdsDataRisk: "RDS_DATA_RISK",
} as const;
export type NameEksaddonmanagement =
  | (typeof NameEksaddonmanagement)[keyof typeof NameEksaddonmanagement]
  | (string & {});

export const nameEksaddonmanagementSchema: EnumSchema<NameEksaddonmanagement> =
  s.enumOf<NameEksaddonmanagement>(NameEksaddonmanagement);
