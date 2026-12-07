import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loginAttributeSchema, type LoginAttribute } from "./login-attribute.js";
import { remoteIpDetailsSchema, type RemoteIpDetails } from "./remote-ip-details.js";

export type RdsLoginAttemptAction = {
  remoteIpDetails?: RemoteIpDetails;
  /** Indicates the login attributes used in the login attempt. */
  loginAttributes?: LoginAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsLoginAttemptActionSchema: Schema<RdsLoginAttemptAction> = s.object<RdsLoginAttemptAction>(
  {
    remoteIpDetails: s.optional(s.lazy(() => remoteIpDetailsSchema)),
    loginAttributes: s.optional(s.array(s.lazy(() => loginAttributeSchema))),
    _keysMap: {
      remoteIpDetails: "RemoteIpDetails",
      loginAttributes: "LoginAttributes",
    },
  },
  { additionalProperties: s.json() },
);
