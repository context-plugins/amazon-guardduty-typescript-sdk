import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationPropertiesSchema, type DestinationProperties } from "./destination-properties.js";

export type DetectorPublishingDestinationRequestUpdatePublishingDestination = {
  destinationProperties?: DestinationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorPublishingDestinationRequestUpdatePublishingDestinationSchema: Schema<DetectorPublishingDestinationRequestUpdatePublishingDestination> =
  s.object<DetectorPublishingDestinationRequestUpdatePublishingDestination>(
    {
      destinationProperties: s.optional(s.lazy(() => destinationPropertiesSchema)),
      _keysMap: {
        destinationProperties: "DestinationProperties",
      },
    },
    { additionalProperties: s.json() },
  );
