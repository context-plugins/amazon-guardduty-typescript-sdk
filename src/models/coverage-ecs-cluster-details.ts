import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerInstanceDetailsSchema,
  type ContainerInstanceDetails,
} from "./container-instance-details.js";
import { fargateDetailsSchema, type FargateDetails } from "./fargate-details.js";

export type CoverageEcsClusterDetails = {
  /** The name of the Amazon ECS cluster. */
  clusterName?: string;
  fargateDetails?: FargateDetails;
  containerInstanceDetails?: ContainerInstanceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageEcsClusterDetailsSchema: Schema<CoverageEcsClusterDetails> =
  s.object<CoverageEcsClusterDetails>(
    {
      clusterName: s.optional(s.string()),
      fargateDetails: s.optional(s.lazy(() => fargateDetailsSchema)),
      containerInstanceDetails: s.optional(s.lazy(() => containerInstanceDetailsSchema)),
      _keysMap: {
        clusterName: "ClusterName",
        fargateDetails: "FargateDetails",
        containerInstanceDetails: "ContainerInstanceDetails",
      },
    },
    { additionalProperties: s.json() },
  );
