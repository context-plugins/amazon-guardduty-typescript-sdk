import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerSchema, type Container } from "./container.js";
import { volumeSchema, type Volume } from "./volume.js";

export type KubernetesWorkloadDetails = {
  /** Kubernetes workload name. */
  name?: string;
  /** Kubernetes workload type (e.g. Pod, Deployment, etc.). */
  type?: string;
  /** Kubernetes workload ID. */
  uid?: string;
  /** Kubernetes namespace that the workload is part of. */
  namespace?: string;
  /** Whether the hostNetwork flag is enabled for the pods included in the workload. */
  hostNetwork?: boolean;
  /** The service account name that is associated with a Kubernetes workload. */
  serviceAccountName?: string;
  /** Containers running as part of the Kubernetes workload. */
  containers?: Container[];
  /** Volumes used by the Kubernetes workload. */
  volumes?: Volume[];
  /** Whether the host IPC flag is enabled for the pods in the workload. */
  hostIpc?: boolean;
  /** Whether the host PID flag is enabled for the pods in the workload. */
  hostPid?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesWorkloadDetailsSchema: Schema<KubernetesWorkloadDetails> =
  s.object<KubernetesWorkloadDetails>(
    {
      name: s.optional(s.string()),
      type: s.optional(s.string()),
      uid: s.optional(s.string()),
      namespace: s.optional(s.string()),
      hostNetwork: s.optional(s.boolean()),
      serviceAccountName: s.optional(s.string()),
      containers: s.optional(s.array(s.lazy(() => containerSchema))),
      volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
      hostIpc: s.optional(s.boolean()),
      hostPid: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        type: "Type",
        uid: "Uid",
        namespace: "Namespace",
        hostNetwork: "HostNetwork",
        serviceAccountName: "ServiceAccountName",
        containers: "Containers",
        volumes: "Volumes",
        hostIpc: "HostIPC",
        hostPid: "HostPID",
      },
    },
    { additionalProperties: s.json() },
  );
