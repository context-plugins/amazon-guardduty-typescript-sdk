import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerFindingResource = {
  /**
   * The container image information, including the image name and tag used to run the container
   * that was involved in the finding.
   */
  image: string;
  /** The unique ID associated with the container image. */
  imageUid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerFindingResourceSchema: Schema<ContainerFindingResource> =
  s.object<ContainerFindingResource>(
    {
      image: s.string(),
      imageUid: s.optional(s.string()),
      _keysMap: {
        image: "Image",
        imageUid: "ImageUid",
      },
    },
    { additionalProperties: s.json() },
  );
