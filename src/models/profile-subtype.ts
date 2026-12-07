import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The frequency of the anomaly. */
export const ProfileSubtype = {
  Frequent: "FREQUENT",
  Infrequent: "INFREQUENT",
  Unseen: "UNSEEN",
  Rare: "RARE",
  Count: "COUNT",
  Average: "AVERAGE",
} as const;
export type ProfileSubtype = (typeof ProfileSubtype)[keyof typeof ProfileSubtype] | (string & {});

export const profileSubtypeSchema: EnumSchema<ProfileSubtype> = s.enumOf<ProfileSubtype>(ProfileSubtype);
