import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coverageEc2InstanceDetailsSchema,
  type CoverageEc2InstanceDetails,
} from "./coverage-ec2-instance-details.js";
import {
  coverageEcsClusterDetailsSchema,
  type CoverageEcsClusterDetails,
} from "./coverage-ecs-cluster-details.js";
import {
  coverageEksClusterDetailsSchema,
  type CoverageEksClusterDetails,
} from "./coverage-eks-cluster-details.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type CoverageResourceDetails = {
  eksClusterDetails?: CoverageEksClusterDetails;
  ecsClusterDetails?: CoverageEcsClusterDetails;
  ec2InstanceDetails?: CoverageEc2InstanceDetails;
  /** The type of Amazon Web Services resource. */
  resourceType?: ResourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageResourceDetailsSchema: Schema<CoverageResourceDetails> =
  s.object<CoverageResourceDetails>(
    {
      eksClusterDetails: s.optional(s.lazy(() => coverageEksClusterDetailsSchema)),
      ecsClusterDetails: s.optional(s.lazy(() => coverageEcsClusterDetailsSchema)),
      ec2InstanceDetails: s.optional(s.lazy(() => coverageEc2InstanceDetailsSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
      _keysMap: {
        eksClusterDetails: "EksClusterDetails",
        ecsClusterDetails: "EcsClusterDetails",
        ec2InstanceDetails: "Ec2InstanceDetails",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
