import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecsTaskDetailsSchema, type EcsTaskDetails } from "./ecs-task-details.js";
import { tagSchema, type Tag } from "./tag.js";

export type EcsClusterDetails = {
  /** The name of the ECS Cluster. */
  name?: string;
  /** The Amazon Resource Name (ARN) that identifies the cluster. */
  arn?: string;
  /** The status of the ECS cluster. */
  status?: string;
  /** The number of services that are running on the cluster in an ACTIVE state. */
  activeServicesCount?: number;
  /** The number of container instances registered into the cluster. */
  registeredContainerInstancesCount?: number;
  /** The number of tasks in the cluster that are in the RUNNING state. */
  runningTasksCount?: number;
  /** The tags of the ECS Cluster. */
  tags?: Tag[];
  taskDetails?: EcsTaskDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsClusterDetailsSchema: Schema<EcsClusterDetails> = s.object<EcsClusterDetails>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    status: s.optional(s.string()),
    activeServicesCount: s.optional(s.int()),
    registeredContainerInstancesCount: s.optional(s.int()),
    runningTasksCount: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    taskDetails: s.optional(s.lazy(() => ecsTaskDetailsSchema)),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      status: "Status",
      activeServicesCount: "ActiveServicesCount",
      registeredContainerInstancesCount: "RegisteredContainerInstancesCount",
      runningTasksCount: "RunningTasksCount",
      tags: "Tags",
      taskDetails: "TaskDetails",
    },
  },
  { additionalProperties: s.json() },
);
