import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autonomousSystemSchema, type AutonomousSystem } from "./autonomous-system.js";
import { networkConnectionSchema, type NetworkConnection } from "./network-connection.js";
import { networkGeoLocationSchema, type NetworkGeoLocation } from "./network-geo-location.js";

export type NetworkEndpoint = {
  /** The ID of the network endpoint. */
  id: string;
  /** The IP address associated with the network endpoint. */
  ip?: string;
  /** The domain information for the network endpoint. */
  domain?: string;
  /** The port number associated with the network endpoint. */
  port?: number;
  location?: NetworkGeoLocation;
  autonomousSystem?: AutonomousSystem;
  connection?: NetworkConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkEndpointSchema: Schema<NetworkEndpoint> = s.object<NetworkEndpoint>(
  {
    id: s.string(),
    ip: s.optional(s.string()),
    domain: s.optional(s.string()),
    port: s.optional(s.int()),
    location: s.optional(s.lazy(() => networkGeoLocationSchema)),
    autonomousSystem: s.optional(s.lazy(() => autonomousSystemSchema)),
    connection: s.optional(s.lazy(() => networkConnectionSchema)),
    _keysMap: {
      id: "Id",
      ip: "Ip",
      domain: "Domain",
      port: "Port",
      location: "Location",
      autonomousSystem: "AutonomousSystem",
      connection: "Connection",
    },
  },
  { additionalProperties: s.json() },
);
