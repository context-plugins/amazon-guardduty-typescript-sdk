import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoteAccountDetails = {
  /** The Amazon Web Services account ID of the remote API caller. */
  accountId?: string;
  /**
   * Details on whether the Amazon Web Services account of the remote API caller is related to your
   * GuardDuty environment. If this value is True the API caller is affiliated to your account in
   * some way. If it is False the API caller is from outside your environment.
   */
  affiliated?: boolean;
  /**
   * If the remote account belongs to an Amazon Web Services service, this field indicates which
   * service the remote account belongs to.
   */
  awsServiceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remoteAccountDetailsSchema: Schema<RemoteAccountDetails> = s.object<RemoteAccountDetails>(
  {
    accountId: s.optional(s.string()),
    affiliated: s.optional(s.boolean()),
    awsServiceName: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      affiliated: "Affiliated",
      awsServiceName: "AwsServiceName",
    },
  },
  { additionalProperties: s.json() },
);
