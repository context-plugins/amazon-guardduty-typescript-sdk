import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGetFilterResponseSchema, type ActionGetFilterResponse } from "./action-get-filter-response.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";

export type GetFilterResponse = {
  /** The name of the filter. */
  name: string;
  /** The description of the filter. */
  description?: string;
  /** Specifies the action that is to be applied to the findings that match the filter. */
  action: ActionGetFilterResponse;
  /**
   * Specifies the position of the filter in the list of current filters. Also specifies the order
   * in which this filter is applied to the findings.
   */
  rank?: number;
  findingCriteria: FindingCriteria;
  /** The tags of the filter resource. */
  tags?: Record<string, string>;
  /**
   * The timestamp when the filter was created. This field is not available for filters that were
   * created before the lifecycle metadata feature was enabled (legacy filters).
   */
  createdAt?: Date;
  /**
   * The timestamp when the filter was last updated. For legacy filters, this field is present only
   * after the filter has been updated at least once since the lifecycle metadata feature was
   * enabled.
   */
  updatedAt?: Date;
  /**
   * The version of the filter. Every time the filter is updated, the version increments by 1. This
   * field is not available for legacy filters that were created before the lifecycle metadata
   * feature was enabled.
   */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterResponseSchema: Schema<GetFilterResponse> = s.object<GetFilterResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    action: actionGetFilterResponseSchema,
    rank: s.optional(s.int()),
    findingCriteria: findingCriteriaSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    version: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      description: "Description",
      action: "Action",
      rank: "Rank",
      findingCriteria: "FindingCriteria",
      tags: "Tags",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
