import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerSchema, type Container } from "./container.js";
import { tagSchema, type Tag } from "./tag.js";
import { volumeSchema, type Volume } from "./volume.js";

export type EcsTaskDetails = {
  /** The Amazon Resource Name (ARN) of the task. */
  arn?: string;
  /** The ARN of the task definition that creates the task. */
  definitionArn?: string;
  /** The version counter for the task. */
  version?: string;
  /** The Unix timestamp for the time when the task was created. */
  taskCreatedAt?: Date;
  /** The Unix timestamp for the time when the task started. */
  startedAt?: Date;
  /** Contains the tag specified when a task is started. */
  startedBy?: string;
  /** The tags of the ECS Task. */
  tags?: Tag[];
  /** The list of data volume definitions for the task. */
  volumes?: Volume[];
  /** The containers that's associated with the task. */
  containers?: Container[];
  /** The name of the task group that's associated with the task. */
  group?: string;
  /** A capacity on which the task is running. For example, Fargate and EC2. */
  launchType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsTaskDetailsSchema: Schema<EcsTaskDetails> = s.object<EcsTaskDetails>(
  {
    arn: s.optional(s.string()),
    definitionArn: s.optional(s.string()),
    version: s.optional(s.string()),
    taskCreatedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    startedBy: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
    containers: s.optional(s.array(s.lazy(() => containerSchema))),
    group: s.optional(s.string()),
    launchType: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      definitionArn: "DefinitionArn",
      version: "Version",
      taskCreatedAt: "TaskCreatedAt",
      startedAt: "StartedAt",
      startedBy: "StartedBy",
      tags: "Tags",
      volumes: "Volumes",
      containers: "Containers",
      group: "Group",
      launchType: "LaunchType",
    },
  },
  { additionalProperties: s.json() },
);
