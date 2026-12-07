import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutonomousSystem = {
  /** Name associated with the Autonomous System (AS). */
  name: string;
  /** The unique number that identifies the Autonomous System (AS). */
  number: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autonomousSystemSchema: Schema<AutonomousSystem> = s.object<AutonomousSystem>(
  {
    name: s.string(),
    number: s.int(),
    _keysMap: {
      name: "Name",
      number: "Number",
    },
  },
  { additionalProperties: s.json() },
);
