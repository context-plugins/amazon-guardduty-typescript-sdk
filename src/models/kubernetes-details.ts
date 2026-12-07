import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kubernetesUserDetailsSchema, type KubernetesUserDetails } from "./kubernetes-user-details.js";
import {
  kubernetesWorkloadDetailsSchema,
  type KubernetesWorkloadDetails,
} from "./kubernetes-workload-details.js";

export type KubernetesDetails = {
  kubernetesUserDetails?: KubernetesUserDetails;
  kubernetesWorkloadDetails?: KubernetesWorkloadDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesDetailsSchema: Schema<KubernetesDetails> = s.object<KubernetesDetails>(
  {
    kubernetesUserDetails: s.optional(s.lazy(() => kubernetesUserDetailsSchema)),
    kubernetesWorkloadDetails: s.optional(s.lazy(() => kubernetesWorkloadDetailsSchema)),
    _keysMap: {
      kubernetesUserDetails: "KubernetesUserDetails",
      kubernetesWorkloadDetails: "KubernetesWorkloadDetails",
    },
  },
  { additionalProperties: s.json() },
);
