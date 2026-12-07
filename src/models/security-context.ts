import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityContext = {
  /** Whether the container is privileged. */
  privileged?: boolean;
  /**
   * Whether or not a container or a Kubernetes pod is allowed to gain more privileges than its
   * parent process.
   */
  allowPrivilegeEscalation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityContextSchema: Schema<SecurityContext> = s.object<SecurityContext>(
  {
    privileged: s.optional(s.boolean()),
    allowPrivilegeEscalation: s.optional(s.boolean()),
    _keysMap: {
      privileged: "Privileged",
      allowPrivilegeEscalation: "AllowPrivilegeEscalation",
    },
  },
  { additionalProperties: s.json() },
);
