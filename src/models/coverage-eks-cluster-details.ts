import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addonDetailsSchema, type AddonDetails } from "./addon-details.js";
import {
  managementTypeCoverageEksClusterDetailsSchema,
  type ManagementTypeCoverageEksClusterDetails,
} from "./management-type-coverage-eks-cluster-details.js";

export type CoverageEksClusterDetails = {
  /** Name of the EKS cluster. */
  clusterName?: string;
  /** Represents the nodes within the EKS cluster that have a HEALTHY coverage status. */
  coveredNodes?: number;
  /** Represents all the nodes within the EKS cluster in your account. */
  compatibleNodes?: number;
  addonDetails?: AddonDetails;
  /**
   * Indicates how the Amazon EKS add-on GuardDuty agent is managed for this EKS cluster.
   * AUTO_MANAGED indicates GuardDuty deploys and manages updates for this resource. MANUAL
   * indicates that you are responsible to deploy, update, and manage the Amazon EKS add-on
   * GuardDuty agent for this resource.
   */
  managementType?: ManagementTypeCoverageEksClusterDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageEksClusterDetailsSchema: Schema<CoverageEksClusterDetails> =
  s.object<CoverageEksClusterDetails>(
    {
      clusterName: s.optional(s.string()),
      coveredNodes: s.optional(s.int()),
      compatibleNodes: s.optional(s.int()),
      addonDetails: s.optional(s.lazy(() => addonDetailsSchema)),
      managementType: s.optional(s.lazy(() => managementTypeCoverageEksClusterDetailsSchema)),
      _keysMap: {
        clusterName: "ClusterName",
        coveredNodes: "CoveredNodes",
        compatibleNodes: "CompatibleNodes",
        addonDetails: "AddonDetails",
        managementType: "ManagementType",
      },
    },
    { additionalProperties: s.json() },
  );
