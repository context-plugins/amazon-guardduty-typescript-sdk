import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

export type NetworkConnection = {
  /** The direction in which the network traffic is flowing. */
  direction: Direction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConnectionSchema: Schema<NetworkConnection> = s.object<NetworkConnection>(
  {
    direction: directionSchema,
    _keysMap: {
      direction: "Direction",
    },
  },
  { additionalProperties: s.json() },
);
