import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemotePortDetails = {
  /** The port number of the remote connection. */
  port?: number;
  /** The port name of the remote connection. */
  portName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remotePortDetailsSchema: Schema<RemotePortDetails> = s.object<RemotePortDetails>(
  {
    port: s.optional(s.int()),
    portName: s.optional(s.string()),
    _keysMap: {
      port: "Port",
      portName: "PortName",
    },
  },
  { additionalProperties: s.json() },
);
