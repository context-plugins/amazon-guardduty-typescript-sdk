import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTypeSchema, type LaunchType } from "./launch-type.js";

export type EcsTask = {
  /** The timestamp indicating when the Amazon ECS task was created, in UTC format. */
  createdAt?: Date;
  /**
   * The ARN of task definition which describes the container and volume definitions of the Amazon
   * ECS task.
   */
  taskDefinitionArn?: string;
  /** The infrastructure type on which the Amazon ECS task runs. */
  launchType?: LaunchType;
  /** A list of unique identifiers for the containers associated with the Amazon ECS task. */
  containerUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsTaskSchema: Schema<EcsTask> = s.object<EcsTask>(
  {
    createdAt: s.optional(s.dateTime()),
    taskDefinitionArn: s.optional(s.string()),
    launchType: s.optional(s.lazy(() => launchTypeSchema)),
    containerUids: s.optional(s.array(s.string())),
    _keysMap: {
      createdAt: "CreatedAt",
      taskDefinitionArn: "TaskDefinitionArn",
      launchType: "LaunchType",
      containerUids: "ContainerUids",
    },
  },
  { additionalProperties: s.json() },
);
