import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocalPortDetails = {
  /** The port number of the local connection. */
  port?: number;
  /** The port name of the local connection. */
  portName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localPortDetailsSchema: Schema<LocalPortDetails> = s.object<LocalPortDetails>(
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
