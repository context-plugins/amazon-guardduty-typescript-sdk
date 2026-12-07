import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionDetectorFilterRequestSchema,
  type ActionDetectorFilterRequest,
} from "./action-detector-filter-request.js";
import { findingCriteriaSchema, type FindingCriteria } from "./finding-criteria.js";

export type DetectorFilterRequest = {
  /**
   * The name of the filter. Valid characters include period (.), underscore (_), dash (-), and
   * alphanumeric characters. A whitespace is considered to be an invalid character.
   */
  name: string;
  /**
   * The description of the filter. Valid characters include alphanumeric characters, and special
   * characters such as hyphen, period, colon, underscore, parentheses ({ }, [ ], and ( )), forward
   * slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.
   */
  description?: string;
  /**
   * Specifies the action that is to be applied to the findings that match the filter. Default: NOOP
   */
  action?: ActionDetectorFilterRequest;
  /**
   * Specifies the position of the filter in the list of current filters. Also specifies the order
   * in which this filter is applied to the findings.
   */
  rank?: number;
  findingCriteria: FindingCriteria;
  /** The idempotency token for the create request. */
  clientToken?: string;
  /** The tags to be added to a new filter resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectorFilterRequestSchema: Schema<DetectorFilterRequest> = s.object<DetectorFilterRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    action: s.optional(s.lazy(() => actionDetectorFilterRequestSchema)),
    rank: s.optional(s.int()),
    findingCriteria: findingCriteriaSchema,
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      action: "Action",
      rank: "Rank",
      findingCriteria: "FindingCriteria",
      clientToken: "ClientToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
