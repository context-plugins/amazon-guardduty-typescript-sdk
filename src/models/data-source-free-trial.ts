import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceFreeTrial = {
  /** A value that specifies the number of days left to use each enabled data source. */
  freeTrialDaysRemaining?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceFreeTrialSchema: Schema<DataSourceFreeTrial> = s.object<DataSourceFreeTrial>(
  {
    freeTrialDaysRemaining: s.optional(s.int()),
    _keysMap: {
      freeTrialDaysRemaining: "FreeTrialDaysRemaining",
    },
  },
  { additionalProperties: s.json() },
);
