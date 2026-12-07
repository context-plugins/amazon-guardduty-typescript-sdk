import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kubernetesResourcesTypesSchema,
  type KubernetesResourcesTypes,
} from "./kubernetes-resources-types.js";

export type KubernetesWorkload = {
  /** A list of unique identifiers for the containers that are part of the Kubernetes workload. */
  containerUids?: string[];
  /**
   * The Kubernetes namespace in which the workload is running, providing logical isolation within
   * the cluster.
   */
  namespace?: string;
  /** The types of Kubernetes resources involved in the workload. */
  kubernetesResourcesTypes?: KubernetesResourcesTypes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesWorkloadSchema: Schema<KubernetesWorkload> = s.object<KubernetesWorkload>(
  {
    containerUids: s.optional(s.array(s.string())),
    namespace: s.optional(s.string()),
    kubernetesResourcesTypes: s.optional(s.lazy(() => kubernetesResourcesTypesSchema)),
    _keysMap: {
      containerUids: "ContainerUids",
      namespace: "Namespace",
      kubernetesResourcesTypes: "KubernetesResourcesTypes",
    },
  },
  { additionalProperties: s.json() },
);
