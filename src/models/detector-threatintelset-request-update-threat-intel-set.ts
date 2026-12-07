import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorThreatintelsetRequestUpdateThreatIntelSet = {
  /** The unique ID that specifies the ThreatIntelSet that you want to update. */
  name?: string;
  /** The updated URI of the file that contains the ThreateIntelSet. */
  location?: string;
  /** The updated Boolean value that specifies whether the ThreateIntelSet is active or not. */
  activate?: boolean;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorThreatintelsetRequestUpdateThreatIntelSetSchema: Schema<DetectorThreatintelsetRequestUpdateThreatIntelSet> =
  s.object<DetectorThreatintelsetRequestUpdateThreatIntelSet>(
    {
      name: s.optional(s.string()),
      location: s.optional(s.string()),
      activate: s.optional(s.boolean()),
      expectedBucketOwner: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        location: "Location",
        activate: "Activate",
        expectedBucketOwner: "ExpectedBucketOwner",
      },
    },
    { additionalProperties: s.json() },
  );
