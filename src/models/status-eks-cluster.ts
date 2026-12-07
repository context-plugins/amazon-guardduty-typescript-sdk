import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the Amazon EKS cluster. */
export const StatusEksCluster = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
  Updating: "UPDATING",
  Pending: "PENDING",
} as const;
export type StatusEksCluster = (typeof StatusEksCluster)[keyof typeof StatusEksCluster] | (string & {});

export const statusEksClusterSchema: EnumSchema<StatusEksCluster> =
  s.enumOf<StatusEksCluster>(StatusEksCluster);
