import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityContextSchema, type SecurityContext } from "./security-context.js";
import { volumeMountSchema, type VolumeMount } from "./volume-mount.js";

export type Container = {
  /** The container runtime (such as, Docker or containerd) used to run the container. */
  containerRuntime?: string;
  /** Container ID. */
  id?: string;
  /** Container name. */
  name?: string;
  /** Container image. */
  image?: string;
  /**
   * Part of the image name before the last slash. For example, imagePrefix for
   * public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image
   * name is relative and does not have a slash, this field is empty.
   */
  imagePrefix?: string;
  /** Container volume mounts. */
  volumeMounts?: VolumeMount[];
  securityContext?: SecurityContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerSchema: Schema<Container> = s.object<Container>(
  {
    containerRuntime: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    image: s.optional(s.string()),
    imagePrefix: s.optional(s.string()),
    volumeMounts: s.optional(s.array(s.lazy(() => volumeMountSchema))),
    securityContext: s.optional(s.lazy(() => securityContextSchema)),
    _keysMap: {
      containerRuntime: "ContainerRuntime",
      id: "Id",
      name: "Name",
      image: "Image",
      imagePrefix: "ImagePrefix",
      volumeMounts: "VolumeMounts",
      securityContext: "SecurityContext",
    },
  },
  { additionalProperties: s.json() },
);
