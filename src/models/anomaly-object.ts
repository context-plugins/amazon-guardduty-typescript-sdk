import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationsSchema, type Observations } from "./observations.js";
import { profileSubtypeSchema, type ProfileSubtype } from "./profile-subtype.js";
import { profileTypeSchema, type ProfileType } from "./profile-type.js";

export type AnomalyObject = {
  /** The type of behavior of the profile. */
  profileType?: ProfileType;
  /** The frequency of the anomaly. */
  profileSubtype?: ProfileSubtype;
  observations?: Observations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyObjectSchema: Schema<AnomalyObject> = s.object<AnomalyObject>(
  {
    profileType: s.optional(s.lazy(() => profileTypeSchema)),
    profileSubtype: s.optional(s.lazy(() => profileSubtypeSchema)),
    observations: s.optional(s.lazy(() => observationsSchema)),
    _keysMap: {
      profileType: "ProfileType",
      profileSubtype: "ProfileSubtype",
      observations: "Observations",
    },
  },
  { additionalProperties: s.json() },
);
