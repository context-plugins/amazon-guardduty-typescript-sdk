import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KubernetesPermissionCheckedDetails = {
  /**
   * The verb component of the Kubernetes API call. For example, when you check whether or not you
   * have the permission to call the CreatePod API, the verb component will be Create.
   */
  verb?: string;
  /** The Kubernetes resource with which your Kubernetes API call will interact. */
  resource?: string;
  /** The namespace where the Kubernetes API action will take place. */
  namespace?: string;
  /** Information whether the user has the permission to call the Kubernetes API. */
  allowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesPermissionCheckedDetailsSchema: Schema<KubernetesPermissionCheckedDetails> =
  s.object<KubernetesPermissionCheckedDetails>(
    {
      verb: s.optional(s.string()),
      resource: s.optional(s.string()),
      namespace: s.optional(s.string()),
      allowed: s.optional(s.boolean()),
      _keysMap: {
        verb: "Verb",
        resource: "Resource",
        namespace: "Namespace",
        allowed: "Allowed",
      },
    },
    { additionalProperties: s.json() },
  );
