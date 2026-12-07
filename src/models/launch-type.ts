import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The infrastructure type on which the Amazon ECS task runs. */
export const LaunchType = {
  Fargate: "FARGATE",
  Ec2: "EC2",
} as const;
export type LaunchType = (typeof LaunchType)[keyof typeof LaunchType] | (string & {});

export const launchTypeSchema: EnumSchema<LaunchType> = s.enumOf<LaunchType>(LaunchType);
