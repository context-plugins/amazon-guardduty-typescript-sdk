import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KubernetesRoleBindingDetails = {
  /** The kind of the role. For role binding, this value will be RoleBinding. */
  kind?: string;
  /** The name of the RoleBinding. */
  name?: string;
  /** The unique identifier of the role binding. */
  uid?: string;
  /**
   * The name of the role being referenced. This must match the name of the Role or ClusterRole that
   * you want to bind to.
   */
  roleRefName?: string;
  /** The type of the role being referenced. This could be either Role or ClusterRole. */
  roleRefKind?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesRoleBindingDetailsSchema: Schema<KubernetesRoleBindingDetails> =
  s.object<KubernetesRoleBindingDetails>(
    {
      kind: s.optional(s.string()),
      name: s.optional(s.string()),
      uid: s.optional(s.string()),
      roleRefName: s.optional(s.string()),
      roleRefKind: s.optional(s.string()),
      _keysMap: {
        kind: "Kind",
        name: "Name",
        uid: "Uid",
        roleRefName: "RoleRefName",
        roleRefKind: "RoleRefKind",
      },
    },
    { additionalProperties: s.json() },
  );
