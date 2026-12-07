import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { impersonatedUserSchema, type ImpersonatedUser } from "./impersonated-user.js";

export type KubernetesUserDetails = {
  /** The username of the user who called the Kubernetes API. */
  username?: string;
  /** The user ID of the user who called the Kubernetes API. */
  uid?: string;
  /** The groups that include the user who called the Kubernetes API. */
  groups?: string[];
  /**
   * Entity that assumes the IAM role when Kubernetes RBAC permissions are assigned to that role.
   */
  sessionName?: string[];
  impersonatedUser?: ImpersonatedUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesUserDetailsSchema: Schema<KubernetesUserDetails> = s.object<KubernetesUserDetails>(
  {
    username: s.optional(s.string()),
    uid: s.optional(s.string()),
    groups: s.optional(s.array(s.string())),
    sessionName: s.optional(s.array(s.string())),
    impersonatedUser: s.optional(s.lazy(() => impersonatedUserSchema)),
    _keysMap: {
      username: "Username",
      uid: "Uid",
      groups: "Groups",
      sessionName: "SessionName",
      impersonatedUser: "ImpersonatedUser",
    },
  },
  { additionalProperties: s.json() },
);
