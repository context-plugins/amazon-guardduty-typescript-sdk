import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainDetailsSchema, type DomainDetails } from "./domain-details.js";
import { remoteAccountDetailsSchema, type RemoteAccountDetails } from "./remote-account-details.js";
import { remoteIpDetailsSchema, type RemoteIpDetails } from "./remote-ip-details.js";

export type AwsApiCallAction = {
  /** The Amazon Web Services API name. */
  api?: string;
  /** The Amazon Web Services API caller type. */
  callerType?: string;
  domainDetails?: DomainDetails;
  /** The error code of the failed Amazon Web Services API action. */
  errorCode?: string;
  /** The agent through which the API request was made. */
  userAgent?: string;
  remoteIpDetails?: RemoteIpDetails;
  /** The Amazon Web Services service name whose API was invoked. */
  serviceName?: string;
  remoteAccountDetails?: RemoteAccountDetails;
  /**
   * The details of the Amazon Web Services account that made the API call. This field identifies
   * the resources that were affected by this API call.
   */
  affectedResources?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsApiCallActionSchema: Schema<AwsApiCallAction> = s.object<AwsApiCallAction>(
  {
    api: s.optional(s.string()),
    callerType: s.optional(s.string()),
    domainDetails: s.optional(s.lazy(() => domainDetailsSchema)),
    errorCode: s.optional(s.string()),
    userAgent: s.optional(s.string()),
    remoteIpDetails: s.optional(s.lazy(() => remoteIpDetailsSchema)),
    serviceName: s.optional(s.string()),
    remoteAccountDetails: s.optional(s.lazy(() => remoteAccountDetailsSchema)),
    affectedResources: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      api: "Api",
      callerType: "CallerType",
      domainDetails: "DomainDetails",
      errorCode: "ErrorCode",
      userAgent: "UserAgent",
      remoteIpDetails: "RemoteIpDetails",
      serviceName: "ServiceName",
      remoteAccountDetails: "RemoteAccountDetails",
      affectedResources: "AffectedResources",
    },
  },
  { additionalProperties: s.json() },
);
