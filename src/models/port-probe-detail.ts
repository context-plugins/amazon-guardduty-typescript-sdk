import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localIpDetailsSchema, type LocalIpDetails } from "./local-ip-details.js";
import { localPortDetailsSchema, type LocalPortDetails } from "./local-port-details.js";
import { remoteIpDetailsSchema, type RemoteIpDetails } from "./remote-ip-details.js";

export type PortProbeDetail = {
  localPortDetails?: LocalPortDetails;
  localIpDetails?: LocalIpDetails;
  remoteIpDetails?: RemoteIpDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portProbeDetailSchema: Schema<PortProbeDetail> = s.object<PortProbeDetail>(
  {
    localPortDetails: s.optional(s.lazy(() => localPortDetailsSchema)),
    localIpDetails: s.optional(s.lazy(() => localIpDetailsSchema)),
    remoteIpDetails: s.optional(s.lazy(() => remoteIpDetailsSchema)),
    _keysMap: {
      localPortDetails: "LocalPortDetails",
      localIpDetails: "LocalIpDetails",
      remoteIpDetails: "RemoteIpDetails",
    },
  },
  { additionalProperties: s.json() },
);
