import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerInstanceDetails = {
  /** Represents the nodes in the Amazon ECS cluster that has a HEALTHY coverage status. */
  coveredContainerInstances?: number;
  /** Represents total number of nodes in the Amazon ECS cluster. */
  compatibleContainerInstances?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerInstanceDetailsSchema: Schema<ContainerInstanceDetails> =
  s.object<ContainerInstanceDetails>(
    {
      coveredContainerInstances: s.optional(s.int()),
      compatibleContainerInstances: s.optional(s.int()),
      _keysMap: {
        coveredContainerInstances: "CoveredContainerInstances",
        compatibleContainerInstances: "CompatibleContainerInstances",
      },
    },
    { additionalProperties: s.json() },
  );
