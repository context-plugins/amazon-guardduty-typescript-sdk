import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KubernetesRoleDetails = {
  /** The kind of role. For this API, the value of kind will be Role. */
  kind?: string;
  /** The name of the Kubernetes role. */
  name?: string;
  /** The unique identifier of the Kubernetes role name. */
  uid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesRoleDetailsSchema: Schema<KubernetesRoleDetails> = s.object<KubernetesRoleDetails>(
  {
    kind: s.optional(s.string()),
    name: s.optional(s.string()),
    uid: s.optional(s.string()),
    _keysMap: {
      kind: "Kind",
      name: "Name",
      uid: "Uid",
    },
  },
  { additionalProperties: s.json() },
);
