import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how the Amazon EKS add-on GuardDuty agent is managed for this EKS cluster. AUTO_MANAGED
 * indicates GuardDuty deploys and manages updates for this resource. MANUAL indicates that you are
 * responsible to deploy, update, and manage the Amazon EKS add-on GuardDuty agent for this
 * resource.
 */
export const ManagementTypeCoverageEksClusterDetails = {
  AutoManaged: "AUTO_MANAGED",
  Manual: "MANUAL",
  Disabled: "DISABLED",
} as const;
export type ManagementTypeCoverageEksClusterDetails =
  | (typeof ManagementTypeCoverageEksClusterDetails)[keyof typeof ManagementTypeCoverageEksClusterDetails]
  | (string & {});

export const managementTypeCoverageEksClusterDetailsSchema: EnumSchema<ManagementTypeCoverageEksClusterDetails> =
  s.enumOf<ManagementTypeCoverageEksClusterDetails>(ManagementTypeCoverageEksClusterDetails);
