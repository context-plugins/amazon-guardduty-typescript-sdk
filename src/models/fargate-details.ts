import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managementTypeFargateDetailsSchema,
  type ManagementTypeFargateDetails,
} from "./management-type-fargate-details.js";

export type FargateDetails = {
  /** Runtime coverage issues identified for the resource running on Amazon Web Services Fargate. */
  issues?: string[];
  /**
   * Indicates how the GuardDuty security agent is managed for this resource. AUTO_MANAGED indicates
   * that GuardDuty deploys and manages updates for this resource. DISABLED indicates that the
   * deployment of the GuardDuty security agent is disabled for this resource. The MANUAL status
   * doesn't apply to the Amazon Web Services Fargate (Amazon ECS only) woprkloads.
   */
  managementType?: ManagementTypeFargateDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fargateDetailsSchema: Schema<FargateDetails> = s.object<FargateDetails>(
  {
    issues: s.optional(s.array(s.string())),
    managementType: s.optional(s.lazy(() => managementTypeFargateDetailsSchema)),
    _keysMap: {
      issues: "Issues",
      managementType: "ManagementType",
    },
  },
  { additionalProperties: s.json() },
);
