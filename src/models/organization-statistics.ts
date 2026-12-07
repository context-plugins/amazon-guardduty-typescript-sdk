import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationFeatureStatisticsSchema,
  type OrganizationFeatureStatistics,
} from "./organization-feature-statistics.js";

export type OrganizationStatistics = {
  /** Total number of accounts in your Amazon Web Services organization. */
  totalAccountsCount?: number;
  /**
   * Total number of accounts in your Amazon Web Services organization that are associated with
   * GuardDuty.
   */
  memberAccountsCount?: number;
  /**
   * Total number of active accounts in your Amazon Web Services organization that are associated
   * with GuardDuty.
   */
  activeAccountsCount?: number;
  /** Total number of accounts that have enabled GuardDuty. */
  enabledAccountsCount?: number;
  /** Retrieves the coverage statistics for each feature. */
  countByFeature?: OrganizationFeatureStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationStatisticsSchema: Schema<OrganizationStatistics> = s.object<OrganizationStatistics>(
  {
    totalAccountsCount: s.optional(s.int()),
    memberAccountsCount: s.optional(s.int()),
    activeAccountsCount: s.optional(s.int()),
    enabledAccountsCount: s.optional(s.int()),
    countByFeature: s.optional(s.array(s.lazy(() => organizationFeatureStatisticsSchema))),
    _keysMap: {
      totalAccountsCount: "TotalAccountsCount",
      memberAccountsCount: "MemberAccountsCount",
      activeAccountsCount: "ActiveAccountsCount",
      enabledAccountsCount: "EnabledAccountsCount",
      countByFeature: "CountByFeature",
    },
  },
  { additionalProperties: s.json() },
);
