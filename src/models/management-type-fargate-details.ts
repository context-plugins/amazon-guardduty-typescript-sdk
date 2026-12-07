import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how the GuardDuty security agent is managed for this resource. AUTO_MANAGED indicates
 * that GuardDuty deploys and manages updates for this resource. DISABLED indicates that the
 * deployment of the GuardDuty security agent is disabled for this resource. The MANUAL status
 * doesn't apply to the Amazon Web Services Fargate (Amazon ECS only) woprkloads.
 */
export const ManagementTypeFargateDetails = {
  AutoManaged: "AUTO_MANAGED",
  Manual: "MANUAL",
  Disabled: "DISABLED",
} as const;
export type ManagementTypeFargateDetails =
  | (typeof ManagementTypeFargateDetails)[keyof typeof ManagementTypeFargateDetails]
  | (string & {});

export const managementTypeFargateDetailsSchema: EnumSchema<ManagementTypeFargateDetails> =
  s.enumOf<ManagementTypeFargateDetails>(ManagementTypeFargateDetails);
