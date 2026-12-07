import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portProbeDetailSchema, type PortProbeDetail } from "./port-probe-detail.js";

export type PortProbeAction = {
  /** Indicates whether EC2 blocked the port probe to the instance, such as with an ACL. */
  blocked?: boolean;
  /** A list of objects related to port probe details. */
  portProbeDetails?: PortProbeDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portProbeActionSchema: Schema<PortProbeAction> = s.object<PortProbeAction>(
  {
    blocked: s.optional(s.boolean()),
    portProbeDetails: s.optional(s.array(s.lazy(() => portProbeDetailSchema))),
    _keysMap: {
      blocked: "Blocked",
      portProbeDetails: "PortProbeDetails",
    },
  },
  { additionalProperties: s.json() },
);
