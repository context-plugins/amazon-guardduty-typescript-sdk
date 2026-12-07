import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how the GuardDuty security agent is managed for this resource. AUTO_MANAGED indicates
 * that GuardDuty deploys and manages updates for this resource. MANUAL indicates that you are
 * responsible to deploy, update, and manage the GuardDuty security agent updates for this resource.
 * The DISABLED status doesn't apply to Amazon EC2 instances and Amazon EKS clusters.
 */
export const ManagementType = {
  AutoManaged: "AUTO_MANAGED",
  Manual: "MANUAL",
  Disabled: "DISABLED",
} as const;
export type ManagementType = (typeof ManagementType)[keyof typeof ManagementType] | (string & {});

export const managementTypeSchema: EnumSchema<ManagementType> = s.enumOf<ManagementType>(ManagementType);
