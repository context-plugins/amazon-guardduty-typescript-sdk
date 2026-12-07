import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localIpDetailsSchema, type LocalIpDetails } from "./local-ip-details.js";
import { localPortDetailsSchema, type LocalPortDetails } from "./local-port-details.js";
import { remoteIpDetailsSchema, type RemoteIpDetails } from "./remote-ip-details.js";
import { remotePortDetailsSchema, type RemotePortDetails } from "./remote-port-details.js";

export type NetworkConnectionAction = {
  /** Indicates whether EC2 blocked the network connection to your instance. */
  blocked?: boolean;
  /** The network connection direction. */
  connectionDirection?: string;
  localPortDetails?: LocalPortDetails;
  /** The network connection protocol. */
  protocol?: string;
  localIpDetails?: LocalIpDetails;
  /** The EC2 instance's local elastic network interface utilized for the connection. */
  localNetworkInterface?: string;
  remoteIpDetails?: RemoteIpDetails;
  remotePortDetails?: RemotePortDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConnectionActionSchema: Schema<NetworkConnectionAction> =
  s.object<NetworkConnectionAction>(
    {
      blocked: s.optional(s.boolean()),
      connectionDirection: s.optional(s.string()),
      localPortDetails: s.optional(s.lazy(() => localPortDetailsSchema)),
      protocol: s.optional(s.string()),
      localIpDetails: s.optional(s.lazy(() => localIpDetailsSchema)),
      localNetworkInterface: s.optional(s.string()),
      remoteIpDetails: s.optional(s.lazy(() => remoteIpDetailsSchema)),
      remotePortDetails: s.optional(s.lazy(() => remotePortDetailsSchema)),
      _keysMap: {
        blocked: "Blocked",
        connectionDirection: "ConnectionDirection",
        localPortDetails: "LocalPortDetails",
        protocol: "Protocol",
        localIpDetails: "LocalIpDetails",
        localNetworkInterface: "LocalNetworkInterface",
        remoteIpDetails: "RemoteIpDetails",
        remotePortDetails: "RemotePortDetails",
      },
    },
    { additionalProperties: s.json() },
  );
