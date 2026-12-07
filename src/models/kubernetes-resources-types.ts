import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The types of Kubernetes resources involved in the workload. */
export const KubernetesResourcesTypes = {
  Pods: "PODS",
  Jobs: "JOBS",
  Cronjobs: "CRONJOBS",
  Deployments: "DEPLOYMENTS",
  Daemonsets: "DAEMONSETS",
  Statefulsets: "STATEFULSETS",
  Replicasets: "REPLICASETS",
  Replicationcontrollers: "REPLICATIONCONTROLLERS",
} as const;
export type KubernetesResourcesTypes =
  | (typeof KubernetesResourcesTypes)[keyof typeof KubernetesResourcesTypes]
  | (string & {});

export const kubernetesResourcesTypesSchema: EnumSchema<KubernetesResourcesTypes> =
  s.enumOf<KubernetesResourcesTypes>(KubernetesResourcesTypes);
