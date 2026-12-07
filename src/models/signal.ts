import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySchema, type Activity } from "./activity.js";
import { indicatorSchema, type Indicator } from "./indicator.js";
import { typeSignalSchema, type TypeSignal } from "./type-signal.js";

export type Signal = {
  /** The unique identifier of the signal. */
  uid: string;
  /**
   * The type of the signal used to identify an attack sequence. Signals can be GuardDuty findings
   * or activities observed in data sources that GuardDuty monitors. For more information, see
   * Foundational data sources in the Amazon GuardDuty User Guide. A signal type can be one of the
   * valid values listed in this API. Here are the related descriptions: FINDING - Individually
   * generated GuardDuty finding. CLOUD_TRAIL - Activity observed from CloudTrail logs
   * S3_DATA_EVENTS - Activity observed from CloudTrail data events for S3. Activities associated
   * with this type will show up only when you have enabled G
   */
  type: TypeSignal;
  /** The description of the signal. */
  description?: string;
  /**
   * The name of the signal. For example, when signal type is FINDING, the signal name is the name
   * of the finding.
   */
  name: string;
  /** The timestamp when the first finding or activity related to this signal was observed. */
  createdAt: Date;
  /** The timestamp when this signal was last observed. */
  updatedAt: Date;
  /** The timestamp when the first finding or activity related to this signal was observed. */
  firstSeenAt: Date;
  /** The timestamp when the last finding or activity related to this signal was observed. */
  lastSeenAt: Date;
  /**
   * The severity associated with the signal. For more information about severity, see Findings
   * severity levels in the Amazon GuardDuty User Guide.
   */
  severity?: number;
  /** The number of times this signal was observed. */
  count: number;
  /** Information about the unique identifiers of the resources involved in the signal. */
  resourceUids?: string[];
  /** Information about the IDs of the threat actors involved in the signal. */
  actorIds?: string[];
  /** Information about the endpoint IDs associated with this signal. */
  endpointIds?: string[];
  /** Contains information about the indicators associated with the signals. */
  signalIndicators?: Indicator[];
  /**
   * Contains information about the activities, such as API calls, that were observed for this
   * signal.
   */
  activities?: Activity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalSchema: Schema<Signal> = s.object<Signal>(
  {
    uid: s.string(),
    type: typeSignalSchema,
    description: s.optional(s.string()),
    name: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    firstSeenAt: s.dateTime(),
    lastSeenAt: s.dateTime(),
    severity: s.optional(s.float64()),
    count: s.int(),
    resourceUids: s.optional(s.array(s.string())),
    actorIds: s.optional(s.array(s.string())),
    endpointIds: s.optional(s.array(s.string())),
    signalIndicators: s.optional(s.array(s.lazy(() => indicatorSchema))),
    activities: s.optional(s.array(s.lazy(() => activitySchema))),
    _keysMap: {
      uid: "Uid",
      type: "Type",
      description: "Description",
      name: "Name",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      firstSeenAt: "FirstSeenAt",
      lastSeenAt: "LastSeenAt",
      severity: "Severity",
      count: "Count",
      resourceUids: "ResourceUids",
      actorIds: "ActorIds",
      endpointIds: "EndpointIds",
      signalIndicators: "SignalIndicators",
      activities: "Activities",
    },
  },
  { additionalProperties: s.json() },
);
