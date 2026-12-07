import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentDetailsSchema, type AgentDetails } from "./agent-details.js";
import { managementTypeSchema, type ManagementType } from "./management-type.js";

export type CoverageEc2InstanceDetails = {
  /** The Amazon EC2 instance ID. */
  instanceId?: string;
  /** The instance type of the Amazon EC2 instance. */
  instanceType?: string;
  /** The cluster ARN of the Amazon ECS cluster running on the Amazon EC2 instance. */
  clusterArn?: string;
  agentDetails?: AgentDetails;
  /**
   * Indicates how the GuardDuty security agent is managed for this resource. AUTO_MANAGED indicates
   * that GuardDuty deploys and manages updates for this resource. MANUAL indicates that you are
   * responsible to deploy, update, and manage the GuardDuty security agent updates for this
   * resource. The DISABLED status doesn't apply to Amazon EC2 instances and Amazon EKS clusters.
   */
  managementType?: ManagementType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageEc2InstanceDetailsSchema: Schema<CoverageEc2InstanceDetails> =
  s.object<CoverageEc2InstanceDetails>(
    {
      instanceId: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      clusterArn: s.optional(s.string()),
      agentDetails: s.optional(s.lazy(() => agentDetailsSchema)),
      managementType: s.optional(s.lazy(() => managementTypeSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        instanceType: "InstanceType",
        clusterArn: "ClusterArn",
        agentDetails: "AgentDetails",
        managementType: "ManagementType",
      },
    },
    { additionalProperties: s.json() },
  );
