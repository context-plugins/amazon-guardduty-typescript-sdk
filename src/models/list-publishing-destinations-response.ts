import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type ListPublishingDestinationsResponse = {
  /** A Destinations object that includes information about each publishing destination returned. */
  destinations: Destination[];
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPublishingDestinationsResponseSchema: Schema<ListPublishingDestinationsResponse> =
  s.object<ListPublishingDestinationsResponse>(
    {
      destinations: s.array(s.lazy(() => destinationSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        destinations: "Destinations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
