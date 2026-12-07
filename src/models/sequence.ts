import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorSchema, type Actor } from "./actor.js";
import { indicatorSchema, type Indicator } from "./indicator.js";
import { networkEndpointSchema, type NetworkEndpoint } from "./network-endpoint.js";
import { resourceV2Schema, type ResourceV2 } from "./resource-v2.js";
import { signalSchema, type Signal } from "./signal.js";

export type Sequence = {
  /** Unique identifier of the attack sequence. */
  uid: string;
  /** Description of the attack sequence. */
  description: string;
  /** Contains information about the actors involved in the attack sequence. */
  actors?: Actor[];
  /** Contains information about the resources involved in the attack sequence. */
  resources?: ResourceV2[];
  /** Contains information about the network endpoints that were used in the attack sequence. */
  endpoints?: NetworkEndpoint[];
  /** Contains information about the signals involved in the attack sequence. */
  signals: Signal[];
  /** Contains information about the indicators observed in the attack sequence. */
  sequenceIndicators?: Indicator[];
  /**
   * Additional types of sequences that may be associated with the attack sequence finding,
   * providing further context about the nature of the detected threat.
   */
  additionalSequenceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceSchema: Schema<Sequence> = s.object<Sequence>(
  {
    uid: s.string(),
    description: s.string(),
    actors: s.optional(s.array(s.lazy(() => actorSchema))),
    resources: s.optional(s.array(s.lazy(() => resourceV2Schema))),
    endpoints: s.optional(s.array(s.lazy(() => networkEndpointSchema))),
    signals: s.array(s.lazy(() => signalSchema)),
    sequenceIndicators: s.optional(s.array(s.lazy(() => indicatorSchema))),
    additionalSequenceTypes: s.optional(s.array(s.string())),
    _keysMap: {
      uid: "Uid",
      description: "Description",
      actors: "Actors",
      resources: "Resources",
      endpoints: "Endpoints",
      signals: "Signals",
      sequenceIndicators: "SequenceIndicators",
      additionalSequenceTypes: "AdditionalSequenceTypes",
    },
  },
  { additionalProperties: s.json() },
);
