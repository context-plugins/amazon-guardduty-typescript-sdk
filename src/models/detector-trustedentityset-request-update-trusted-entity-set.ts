import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectorTrustedentitysetRequestUpdateTrustedEntitySet = {
  /**
   * A user-friendly name to identify the trusted entity set. The name of your list can include
   * lowercase letters, uppercase letters, numbers, dash (-), and underscore (_).
   */
  name?: string;
  /** The URI of the file that contains the trusted entity set. */
  location?: string;
  /**
   * The Amazon Web Services account ID that owns the Amazon S3 bucket specified in the location
   * parameter.
   */
  expectedBucketOwner?: string;
  /**
   * A boolean value that indicates whether GuardDuty is to start using this updated trusted entity
   * set. After you update an entity set, you will need to activate it again. It might take up to 15
   * minutes for the updated entity set to be effective.
   */
  activate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorTrustedentitysetRequestUpdateTrustedEntitySetSchema: Schema<DetectorTrustedentitysetRequestUpdateTrustedEntitySet> =
  s.object<DetectorTrustedentitysetRequestUpdateTrustedEntitySet>(
    {
      name: s.optional(s.string()),
      location: s.optional(s.string()),
      expectedBucketOwner: s.optional(s.string()),
      activate: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        location: "Location",
        expectedBucketOwner: "ExpectedBucketOwner",
        activate: "Activate",
      },
    },
    { additionalProperties: s.json() },
  );
