import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePublishingDestinationResponse = {
  /** The ID of the publishing destination that is created. */
  destinationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPublishingDestinationResponseSchema: Schema<CreatePublishingDestinationResponse> =
  s.object<CreatePublishingDestinationResponse>(
    {
      destinationId: s.string(),
      _keysMap: {
        destinationId: "DestinationId",
      },
    },
    { additionalProperties: s.json() },
  );
